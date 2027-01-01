import {rm,mkdir,cp,writeFile} from 'node:fs/promises';
await rm('dist',{recursive:true,force:true});await mkdir('dist',{recursive:true});for(const path of ['index.html','styles.css','src'])await cp(path,'dist/'+path,{recursive:true});await writeFile('dist/.nojekyll','');console.log('Built static site: dist/');
