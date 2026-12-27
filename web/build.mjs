import {execFileSync} from 'node:child_process';
import {existsSync,readFileSync,writeFileSync,mkdirSync,copyFileSync} from 'node:fs';
import {build} from 'esbuild';
import {transformAsync} from '@babel/core';
import angularLinker from '@angular/compiler-cli/linker/babel';
import {fileURLToPath} from 'node:url';
process.chdir(fileURLToPath(new URL('.',import.meta.url)));
const read=f=>readFileSync(f,'utf8');
const root=process.cwd();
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
for(const folder of ['.','privacy','permissions','evidence','recovery','sharing','studio','press','field','museum','sky','workshop','radio','market','blueprint','cycle','glow']){
 if(!existsSync(folder+'/lab/lesson.html'))continue;
 const prefix=folder==='.'?'':folder+'/';
 const group=['glow','cycle','blueprint','market','radio','workshop','sky','museum','field','press','studio','sharing','recovery','evidence','permissions','privacy'].find(key=>existsSync(prefix+'lab/'+key+'.css'))||'approval';
 execFileSync(process.execPath,['node_modules/@angular/compiler-cli/bundles/src/bin/ngc.js','-p',prefix+'tsconfig.json'],{stdio:'inherit'});
 mkdirSync(prefix+'build',{recursive:true});
 await build({
 absWorkingDir:root+(prefix?'/'+folder:''),
 plugins:[linker],
 entryPoints:{inline:'lab/inline.js',javascript:'examples/javascript.js',react:'examples/react.jsx',vue:'examples/vue.js',angular:'.angular/angular.js'},
 outdir:'build',bundle:true,format:'iife',target:'es2022',minify:true,charset:'utf8',legalComments:'inline',
 define:{'process.env.NODE_ENV':'"production"',ngDevMode:'false',ngJitMode:'false',__VUE_OPTIONS_API__:'false',__VUE_PROD_DEVTOOLS__:'false',__VUE_PROD_HYDRATION_MISMATCH_DETAILS__:'false'},
 logLevel:'info'
});
copyFileSync(prefix+'lab/load.js',prefix+'build/load.js');
const css=read('lab/approval.css')+(group!=='approval'?'\n'+read(prefix+'lab/'+group+'.css'):'');
writeFileSync(prefix+'build/approval.css',css);
const packages=['react','react-dom','scheduler','vue','@vue/shared','@vue/runtime-core','@vue/runtime-dom','@vue/reactivity','@angular/core','@angular/platform-browser','@angular/common','rxjs','tslib'];
const licenses=packages.map(name=>{
 const base='node_modules/'+name+'/';
 for(const f of ['LICENSE','LICENSE.txt','LICENSE.md','LICENSE.TXT']){
   try{return name+'\n'+read(base+f)}catch{}
 }
 throw Error('Missing license for '+name);
}).join('\n\n');
writeFileSync(prefix+'build/notices.txt',licenses);

 const page=read(prefix+'lab/lesson.html').replaceAll('@@assets@@','./').replaceAll(/<[^>]+data-catalog[^>]*>[\s\S]*?<\/a>/g,'').replace('@@notes@@','').replace('@@examples@@','');
 writeFileSync(prefix+'build/index.html','<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>AI-UX '+group+' examples</title><link rel="stylesheet" href="./approval.css"><body class="standalone"><main>'+page+'</main><script defer src="./load.js"></script></body></html>');
}
