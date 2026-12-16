'use strict';
// A fresh install never contacts an old site. Only a site owner moving
// domains needs to provide the exact two HTTPS origins at build time.
function origin(input){
  const value=new URL(input);
  if(value.protocol!=='https:'||value.origin!==input||!/^https:\/\/[a-z0-9.-]+(:\d+)?$/.test(input)){
    throw Error('Expected an HTTPS origin without a path or trailing slash.');
  }
  return value.origin;
}
module.exports=(old,current)=>{
  if(!old)return (_,src)=>src;
  if(!current||current===old)throw Error('Migration requires two distinct origins.');
  const from=origin(old),to=origin(current);
  return (name,src)=>{
    if(name==='records.js')return src.replace("const oldSite = '', site = '';","const oldSite = '"+from+"', site = '"+to+"';");
    if(name==='legacy.html')return src.replace('href="/"','href="'+to+'/"');
    return src;
  };
};
