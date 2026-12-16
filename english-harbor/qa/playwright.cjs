'use strict';

const os=require('node:os');
const path=require('node:path');

function load() {
  if(process.env.PLAYWRIGHT_PATH)return require(process.env.PLAYWRIGHT_PATH);
  try {return require('playwright');} catch {
    return require(path.join(os.homedir(),'.cache','codex-runtimes','codex-primary-runtime','dependencies','node','node_modules','playwright'));
  }
}

module.exports=load();
