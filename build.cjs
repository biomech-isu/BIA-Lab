const fs=require('fs'),files={},generate=require('./src/render.js')
function visit(d){for(const name of fs.readdirSync(d)){const p=d+'/'+name;if(fs.statSync(p).isDirectory())visit(p);else files[p]=fs.readFileSync(p)}}
for(const d of ['src','assets','content','uploads'])if(fs.existsSync(d))visit(d)
files['schema.json']=fs.readFileSync('schema.json')
let out=generate(files,process.argv.includes('--proof'))
fs.rmSync('dist',{recursive:true,force:true})
for(let [p,b] of Object.entries(out)){fs.mkdirSync(require('path').dirname('dist/'+p),{recursive:true});fs.writeFileSync('dist/'+p,b)}
console.log(Object.keys(out).length,'files')
