'use strict';
module.exports=async function launch(chromium,domains=[]){
  const dns=require('node:dns').promises;
  const rules=await Promise.all(domains.map(async host=>'MAP '+host+' '+(await dns.lookup(host,{family:4})).address));
  return chromium.launch({channel:'msedge',headless:true,args:rules.length?['--host-resolver-rules='+rules.join(',')]:[]});
};
