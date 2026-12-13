const http=require('node:http'),fs=require('node:fs'),path=require('node:path')
const types={'index.html':'text/html','game.js':'text/javascript','world.js':'text/javascript','three.js':'text/javascript','style.css':'text/css'}
http.createServer((req,res)=>{
 const f=req.url==='/'?'index.html':req.url.slice(1)
 if(!Object.hasOwn(types,f)){res.writeHead(404);res.end();return}
 res.writeHead(200,{'Content-Type':types[f]+'; charset=utf-8','Cache-Control':'no-store'})
 fs.createReadStream(path.join(__dirname,f)).pipe(res)
}).listen(8791,'127.0.0.1',()=>console.log('Sunshine Kids Adventure • http://127.0.0.1:8791'))
