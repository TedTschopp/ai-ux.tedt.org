import {execFileSync} from 'node:child_process';
import {readFileSync,writeFileSync,mkdirSync,copyFileSync} from 'node:fs';
import {build} from 'esbuild';
import {transformAsync} from '@babel/core';
import angularLinker from '@angular/compiler-cli/linker/babel';
import {fileURLToPath} from 'node:url';
process.chdir(fileURLToPath(new URL('.',import.meta.url)));
const read=f=>readFileSync(f,'utf8');
execFileSync(process.execPath,['node_modules/@angular/compiler-cli/bundles/src/bin/ngc.js','-p','tsconfig.json'],{stdio:'inherit'});
mkdirSync('build',{recursive:true});
// Framework dependencies ship partially compiled. Resolve them ahead of time
// so the standalone Angular app never needs a browser compiler.
const linker = {name:'angular-linker',setup(builder){
  builder.onLoad({filter:/node_modules.*@angular.*\.mjs$/},async ({path})=>{
    const contents=read(path);
    if(!contents.includes('ɵɵngDeclare'))return;
    const linked=await transformAsync(contents,{filename:path,babelrc:false,configFile:false,
      compact:true,plugins:[[angularLinker,{linkerJitMode:false}]]});
    return {contents:linked.code,loader:'js'};
  });
}};
await build({
 plugins:[linker],
 entryPoints:{inline:'lab/inline.js',javascript:'examples/javascript.js',react:'examples/react.jsx',vue:'examples/vue.js',angular:'.angular/angular.js'},
 outdir:'build',bundle:true,format:'iife',target:'es2022',minify:true,charset:'utf8',legalComments:'inline',
 define:{'process.env.NODE_ENV':'"production"',ngDevMode:'false',ngJitMode:'false',__VUE_OPTIONS_API__:'false',__VUE_PROD_DEVTOOLS__:'false',__VUE_PROD_HYDRATION_MISMATCH_DETAILS__:'false'},
 logLevel:'info'
});
for(const f of ['load.js','approval.css'])copyFileSync('lab/'+f,'build/'+f);
const packages=['react','react-dom','scheduler','vue','@vue/shared','@vue/runtime-core','@vue/runtime-dom','@vue/reactivity','@angular/core','@angular/platform-browser','@angular/common','rxjs','tslib'];
const licenses=packages.map(name=>{
 const base='node_modules/'+name+'/';
 for(const f of ['LICENSE','LICENSE.txt','LICENSE.md','LICENSE.TXT']){
   try{return name+'\n'+read(base+f)}catch{}
 }
 throw Error('Missing license for '+name);
}).join('\n\n');
writeFileSync('build/notices.txt',licenses);
if(read('lab/lesson.html').length){
 const page=read('lab/lesson.html').replaceAll('@@assets@@','./').replaceAll(/<[^>]+data-catalog[^>]*>[\s\S]*?<\/a>/g,'').replace('@@notes@@','').replace('@@examples@@','');
 writeFileSync('build/index.html','<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>AI-UX approval examples</title><link rel="stylesheet" href="./approval.css"><body class="standalone"><main>'+page+'</main><script defer src="./load.js"></script></body></html>');
}
