import {build} from 'esbuild';
import {readFile} from 'node:fs/promises';
import {createRequire} from 'node:module';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..'),require=createRequire(import.meta.url);
const threeRoot=path.dirname(path.dirname(require.resolve('three'))),license=await readFile(path.join(threeRoot,'LICENSE'),'utf8');
await build({entryPoints:[path.join(root,'browser/ludo-scene.js')],outfile:path.join(root,'public/ludo-3d.js'),bundle:true,minify:true,format:'iife',target:'es2022',nodePaths:(process.env.NODE_PATH||'').split(path.delimiter).filter(Boolean),banner:{js:'/*! '+license+' */'}});
