/** Export the same records as the browser, including labels defined in the page. */
import {readFileSync, writeFileSync, existsSync} from "node:fs";
import assert from "node:assert/strict";
import buildCatalog from "../docs/catalog.js";
const root=new URL("../",import.meta.url);
const read=name=>readFileSync(new URL(name,root),"utf8");
const html=read("docs/index.html");
const archive=JSON.parse(read("docs/records.js").trim().replace(/^const archive=/,"").replace(/;$/,""));
const refs={};
for(const [,group] of html.matchAll(/data-ref="([^"]+)"/g)){
  for(const field of group.split("|")){
    const [key,label]=field.split(":");
    assert.ok(archive.links[key],"Missing citation "+key);
    refs[key]=label||archive.links[key][0];
  }
}
for (const [,file] of html.matchAll(/(?:href|src)="([^"#]+)"/g)){
  if(!file.includes("://")) assert.ok(existsSync(new URL("docs/"+file,root)),file);
}
const {db}=buildCatalog(archive,refs);
assert.equal(db.length,new Set(db.map(row=>row.url)).size);
assert.equal(archive.sky["20:40"][1],-18.13);
assert.deepEqual(archive.sky["20:40"].slice(2),[280.52,10.13]);
const csv=rows=>"\uFEFF"+rows.map(row=>row.map(v=>'"'+String(v).replaceAll('"','""')+'"').join(",")).join("\r\n")+"\r\n";
function output(file,text){
  if(process.argv.includes("--check")) {
    if(read(file)!==text) throw Error("Out of date: "+file);
  } else writeFileSync(new URL(file,root),text);
}
const sources=db.map(({cat,title,note,meta,url})=>{
  assert.ok(["https:","http:"].includes(new URL(url).protocol));
  return {category:cat,title,note,source_or_post_time:meta,url};
});
output("data/sources.json",JSON.stringify(sources,null,2)+"\n");
output("data/sources.csv",csv([["类别","标题","核查摘要","来源域名或发帖时间","出处链接"],...sources.map(Object.values)]));
output("data/sky.csv",csv([["北京时间","太阳方位角","太阳高度角","金星方位角","金星高度角"],...Object.entries(archive.sky).map(([time,angles])=>["2010-07-07 "+time,...angles])]));
console.log("Sources:",db.length,"Sky samples:",Object.keys(archive.sky).length,"Inline references:",Object.keys(refs).length);
