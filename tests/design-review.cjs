"use strict";
// Offline review sheets: same source, all three styles, both layouts/palettes.
const fs=require("node:fs"),path=require("node:path"),assert=require("node:assert/strict");
const {spawnSync}=require("node:child_process"),{pathToFileURL}=require("node:url"),world=require("../renderer.js");
const root=path.resolve(__dirname,".."),out=path.join(root,"exports","design-review");
fs.mkdirSync(out,{recursive:true});
const styles=["classic","atlas","storybook"],datasets={real:"real-activity.json",showcase:"showcase-activity.json"};
const chrome=process.env.CHROME_BIN;
for(const [dataset,file] of Object.entries(datasets)){
 const raw=JSON.parse(fs.readFileSync(path.join(root,file),"utf8"));
 for(const layout of ["archipelago","village"])for(const theme of ["dark","light"]){
  const name=[dataset,layout,theme].join("-");
  for(const art of styles){
   const svg=world.render(raw,{layout,theme,art,animated:false});
   fs.writeFileSync(path.join(out,name+"-"+art+".svg"),svg);
  }
  for(const width of [1120,560,360]){
   const page=name+"-"+width+".html",height=Math.ceil(3*width*350/1120+174);
   const html='<!doctype html><html lang="en-GB"><meta charset="utf-8"><title>'+name+' '+width+'</title><style>*{box-sizing:border-box}body{margin:0;background:#101b29;color:#f1f5ed;font:14px Arial,sans-serif}h1{font-size:14px;margin:8px}h2{font-size:13px;margin:8px}img{display:block;width:'+width+'px;height:auto}</style><h1>'+name+' | '+width+' px | same snapshot</h1>'+styles.map(art=>'<h2>'+art+'</h2><img alt="'+art+' '+name+'" src="'+name+'-'+art+'.svg">').join("")+'</html>';
   fs.writeFileSync(path.join(out,page),html);
   if(chrome){
    const png=path.join(out,page.replace(".html",".png"));
    const result=spawnSync(chrome,["--headless=new","--no-sandbox","--disable-gpu","--disable-dev-shm-usage","--hide-scrollbars","--window-size="+width+","+height,"--force-device-scale-factor=1","--screenshot="+png,pathToFileURL(path.join(out,page)).href],{encoding:"utf8",timeout:30000});
    if(result.status!==0)throw Error("Chrome review capture failed: "+result.stderr);
    const bytes=fs.readFileSync(png);
    assert.equal(bytes.subarray(0,8).toString("hex"),"89504e470d0a1a0a");
    assert.equal(bytes.readUInt32BE(16),width);
   }
  }
 }
}
console.log("Review sheets generated: 24 SVGs, 24 comparison pages"+(chrome?", 24 PNG screenshots":" (set CHROME_BIN for screenshots)"));
