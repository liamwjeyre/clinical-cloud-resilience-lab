'use strict';
const fs=require('node:fs');const path=require('node:path');
const p=n=>path.join(__dirname,n);
const template=fs.readFileSync(p('template.html'),'utf8');
const read=n=>fs.readFileSync(p(n),'utf8').replace(/<\/script/gi,'<\\/script');
const out=template.replace('/*__MODEL__*/',()=>read('model.js')).replace('/*__APP__*/',()=>read('app.js'));
fs.writeFileSync(p('index.html'),out);
console.log('Built standalone index.html');
