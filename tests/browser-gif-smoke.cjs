"use strict";
// Optional Chromium integration smoke test. No npm packages or credentials.
const fs=require("node:fs"),os=require("node:os"),path=require("node:path");
const {spawn,spawnSync}=require("node:child_process");
const {createServer}=require("../server.cjs");
const sleep=ms=>new Promise(resolve=>setTimeout(resolve,ms));
async function until(callback,label,timeoutMs=20000){
 const untilAt=Date.now()+timeoutMs;
 let last;
 while(Date.now()<untilAt){
  try{const result=await callback();if(result)return result;}catch(err){last=err;}
  await sleep(125);
 }
 throw Error(label+" timed out"+(last?": "+last.message:""));
}

// Parse actual GIF89a block structure, rather than merely trusting the JS
// arguments passed to the encoder. We must catch regressions in written delays.
function gifFrameDelays(bytes){
 if(bytes.subarray(0,6).toString("ascii")!=="GIF89a")throw Error("Not a GIF89a");
 let at=6;
 const u8=()=>{if(at>=bytes.length)throw Error("Truncated GIF");return bytes[at++];};
 const u16=()=>u8()|(u8()<<8);
 u16();u16();const logicalPacked=u8();u8();u8();
 if(logicalPacked&0x80)at+=3*(1<<((logicalPacked&7)+1));
 const delays=[];let pending=null;
 const skipBlocks=()=>{while(true){const len=u8();if(!len)break;at+=len;if(at>bytes.length)throw Error("Truncated GIF subblock");}};
 while(at<bytes.length){
  const block=u8();
  if(block===0x3b)break;
  if(block===0x21){
   const type=u8(),length=u8();
   if(type===0xf9){
    if(length!==4)throw Error("Unexpected GIF GCE size");
    u8();pending=u16();u8();if(u8()!==0)throw Error("Invalid GIF GCE terminator");
   }else{at+=length;skipBlocks();}
  }else if(block===0x2c){
   for(let i=0;i<8;i++)u8();
   const packed=u8();
   if(packed&0x80)at+=3*(1<<((packed&7)+1));
   u8();skipBlocks();
   delays.push(pending);pending=null;
  }else throw Error("Unexpected GIF block "+block);
 }
 if(at!==bytes.length)throw Error("Unexpected bytes after GIF trailer");
 return delays;
}

function chromeExecutable(){
 for(const candidate of [process.env.CHROME_BIN,"google-chrome","google-chrome-stable","chromium"]){
  if(!candidate)continue;
  if(candidate.includes(path.sep)&&fs.existsSync(candidate))return candidate;
  const found=spawnSync("which",[candidate],{encoding:"utf8"});
  if(found.status===0)return found.stdout.trim();
 }
 throw Error("Chrome or Chromium executable not found");
}
function cdp(url){
 const socket=new WebSocket(url),pending=new Map();
 let sequence=0;
 socket.onmessage=ev=>{
  const packet=JSON.parse(ev.data);
  if(!packet.id)return;
  const wait=pending.get(packet.id);if(!wait)return;
  pending.delete(packet.id);
  packet.error?wait.reject(Error(packet.error.message)):wait.resolve(packet.result);
 };
 socket.onclose=()=>{for(const wait of pending.values())wait.reject(Error("Chrome debugging socket closed"));pending.clear();};
 return {
  socket,
  ready:new Promise((resolve,reject)=>{socket.onopen=resolve;socket.onerror=()=>reject(Error("Cannot connect to Chrome debugging socket"));}),
  send(method,params={}){
   const id=++sequence;
   return new Promise((resolve,reject)=>{
    pending.set(id,{resolve,reject});
    socket.send(JSON.stringify({id,method,params}));
   });
  }
 };
}
async function main(){
 const profile=fs.mkdtempSync(path.join(os.tmpdir(),"dw-browser-"));
 const mode=process.env.DW_SAMPLE||"showcase",art=process.env.DW_ART||"classic",layout=process.env.DW_LAYOUT||"archipelago";
 if(!["classic","atlas","storybook"].includes(art)||!["archipelago","village"].includes(layout))throw Error("Invalid test art or layout");
 if(mode==="real"&&(art!=="classic"||layout!=="archipelago"))throw Error("Live publication uses the approved baseline only");
 const mock=["calendar-sparse","calendar-empty"].includes(mode),reference=mode==="calendar-reference";
 let server=null,chrome=null,connection=null,expectedTotal=null;
 try{
  if(!["showcase","real","calendar-sparse","calendar-empty","calendar-reference"].includes(mode))throw Error("Unknown DW_SAMPLE: "+mode);
  let root=path.resolve(__dirname,"..");
  if(mock){
   // Isolated test-only GraphQL-shaped data. Never overwrite or publish real assets.
   const tempRoot=path.join(profile,"fixture");fs.mkdirSync(tempRoot);
   for(const name of ["index.html","renderer.js","gif.js"])fs.copyFileSync(path.join(root,name),path.join(tempRoot,name));
   const start=Date.parse("2025-11-18T00:00:00Z");
   const days=Array.from({length:365},(_,i)=>{
    const count=mode==="calendar-sparse"&&i%17===0?2:0;
    return {date:new Date(start+i*86400000).toISOString().slice(0,10),count,level:count?"FIRST_QUARTILE":"NONE"};
   });
   const snapshot={schema_version:"1",source:"github",generated_at:"2026-11-17T08:00:00Z",user:{login:"mock-calendar-test"},repositories:[],activity:[],contribution_calendar:{from:days[0].date,to:days.at(-1).date,total_contributions:days.reduce((s,d)=>s+d.count,0),days}};
   fs.writeFileSync(path.join(tempRoot,"real-activity.json"),JSON.stringify(snapshot));
   root=tempRoot;
  }
  const preset=mode==="showcase"?"showcase":"real";
  if(preset==="real")expectedTotal=JSON.parse(fs.readFileSync(path.join(root,"real-activity.json"),"utf8")).contribution_calendar.total_contributions;
  server=createServer(root);
  await new Promise(resolve=>server.listen(0,"127.0.0.1",resolve));
  const port=server.address().port;
  const url="http://127.0.0.1:"+port+"/?sample="+preset+"&layout="+layout+"&theme=dark&art="+art;
  chrome=spawn(chromeExecutable(),[
   "--headless=new","--no-sandbox","--disable-gpu","--disable-dev-shm-usage",
   "--disable-extensions","--no-first-run","--no-default-browser-check",
   "--remote-allow-origins=*","--remote-debugging-port=0",
   "--user-data-dir="+profile,url
  ],{stdio:"ignore"});
  const active=path.join(profile,"DevToolsActivePort");
  const debuggingPort=await until(()=>{
   if(chrome.exitCode!==null)throw Error("Chrome exited: "+chrome.exitCode);
   if(!fs.existsSync(active))return null;
   const lines=fs.readFileSync(active,"utf8").split("\n");
   return /^\d+$/.test(lines[0])?Number(lines[0]):null;
  },"Chrome debugging port");
  const target=await until(async()=>{
   const response=await fetch("http://127.0.0.1:"+debuggingPort+"/json/list");
   const targets=await response.json();
   return targets.find(t=>t.type==="page"&&t.webSocketDebuggerUrl);
  },"Chrome page target");
  connection=cdp(target.webSocketDebuggerUrl);
  await connection.ready;
  await connection.send("Runtime.enable");
  const evaluate=async expression=>{
   const result=await connection.send("Runtime.evaluate",{expression,awaitPromise:true,returnByValue:true});
   if(result.exceptionDetails)throw Error("Browser JS exception: "+result.exceptionDetails.text);
   return result.result.value;
  };
  const ready=await until(async()=>{
   const info=await evaluate('({dates:document.querySelectorAll("svg [data-date]").length,sample:document.querySelector("#sample")?.value,layout:document.querySelector("#layout")?.value,status:document.querySelector("#status")?.textContent})');
   return info?.dates===371&&info.status?.includes(preset==="real"?"REAL GITHUB CONTRIBUTIONS":"212 dates")?info:null;
  },"GitHub contribution calendar DOM",30000);
  if(ready.sample!==preset||ready.layout!==layout)throw Error("Incorrect browser preset: "+JSON.stringify(ready));
  const direction=await evaluate('document.querySelector("#art").value');
  if(direction!==art)throw Error("Art direction not selected");
  if(art!=="classic"&&!await evaluate('document.querySelector("[data-art-style='+art+']")!==null'))throw Error("Experimental art not rendered");
  await evaluate('(() => {window.__gifSmoke=null;window.__frameTrace=[];const render=window.DeveloperWorld.render;window.DeveloperWorld.render=function(raw,opts){const svg=render.apply(this,arguments);if(Number.isInteger(opts?.frame)){window.__frameTrace.push({date:opts.revealDate,slots:(svg.match(/data-date=/g)||[]).length,total:[...svg.matchAll(/data-units="([0-9]+)"/g)].reduce((s,m)=>s+Number(m[1]),0)});}return svg;};const original=window.DeveloperWorldGif.createGif;window.DeveloperWorldGif.createGif=function(frames,width,height,delay){const bytes=original.apply(this,arguments);window.__gifSmoke={magic:Array.from(bytes.slice(0,6),b=>String.fromCharCode(b)).join(""),size:bytes.length,frames:frames.length,width,height,delay};window.__gifSmokeBytes=bytes;return bytes;};document.querySelector("#gif").click();return true;})()');
  const gif=await until(async()=>{
   const info=await evaluate('({data:window.__gifSmoke,status:document.querySelector("#status")?.textContent,busy:document.querySelector("#gif")?.disabled})');
   if(info.status?.startsWith("GIF export failed:"))throw Error(info.status);
   return info.data&&info.status?.startsWith("GIF created")&&!info.busy?info.data:null;
  },"real browser GIF export",90000);
  if(gif.magic!=="GIF89a"||gif.width!==896||gif.height!==280||
     gif.frames!==16||gif.size<5000||gif.size>12*1024*1024){
    throw Error("GIF export metadata unexpected: "+JSON.stringify(gif));
  }
  const trace=await evaluate("window.__frameTrace");
  if(trace.length!==16||trace.some(f=>f.slots!==371))throw Error("Invalid rendered frame geometry");
  if(expectedTotal!==null&&(trace.at(-1).total!==expectedTotal||trace.some((f,i)=>!f.date||i>0&&(f.date<trace[i-1].date||f.total<trace[i-1].total))))throw Error("Calendar reveal or final total incorrect: "+JSON.stringify(trace));
  // Keep only original showcase/live outputs, never mock or offline reference GIFs.
  const encoded=await evaluate('(() => {const bytes=window.__gifSmokeBytes;if(!bytes)throw Error("GIF capture missing");let parts=[];for(let i=0;i<bytes.length;i+=16384)parts.push(String.fromCharCode(...bytes.subarray(i,i+16384)));return btoa(parts.join(""));})()');
  const sample=Buffer.from(encoded,"base64");
  if(sample.length!==gif.size||sample.subarray(0,6).toString("ascii")!=="GIF89a")throw Error("Browser GIF bytes invalid");
  const delays=gifFrameDelays(sample);
  if(delays.length!==16||delays.slice(0,-1).some(n=>n!==45)||delays.at(-1)!==1000)
   throw Error("Completed-world GIF hold is not ten seconds: "+JSON.stringify(delays));
  console.log("Verified animated GIF timing:",JSON.stringify(delays),"centiseconds");
  if(mock||reference||art!=="classic"){
   console.log("Offline calendar browser regression passed:",mode,JSON.stringify(gif),"no output published");
  }else{
   const output=path.resolve(__dirname,"../"+(mode==="real"?"previews/real-archipelago.gif":"exports/archipelago-showcase.gif"));
   fs.mkdirSync(path.dirname(output),{recursive:true});
   fs.writeFileSync(output,sample);
   console.log("Browser GIF export passed:",JSON.stringify(gif),"saved:",output);
  }
 }finally{
  if(connection)connection.socket.close();
  if(chrome&&chrome.exitCode===null){
   await new Promise(resolve=>{
    const timeout=setTimeout(resolve,5000);
    chrome.once("exit",()=>{clearTimeout(timeout);resolve();});
    chrome.kill("SIGTERM");
   });
  }
  if(server?.listening)await new Promise(resolve=>server.close(resolve));
  // Some Chromium children briefly retain files after the parent exits.
  // A cleanup race must never hide a successful rendering/GIF assertion.
  try{fs.rmSync(profile,{force:true,recursive:true,maxRetries:20,retryDelay:200});}
  catch(err){console.warn("Temporary Chromium profile cleanup skipped:",err.message);}
 }
}
main().catch(err=>{console.error(err.stack||err);process.exitCode=1;});
