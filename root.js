const http =require('http')
const userfrom=require('./userFrom')
const userData=require('./userdata')
http.createServer((req,res)=>{
  res.writeHead(200,{'Content-Type':'text/html'})
   if(req.url==='/'){
userfrom(req,res)}
else if (req.url==='/submit'){
    userData(req,res)
}
res.end()
}).listen(900)