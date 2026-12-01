const http=require('http')
const fs=require('fs')
http.createServer((req,res)=>{
fs.readFile('html/index.html','utf-8',(error,data)=>{
if(error){
     res.writeHead(500,{ 'Content-Type': 'text/plan' })
    res.write('internal eror')
    res.end()
}
else{
    res.writeHead(200,{ 'Content-Type': 'text/html' })
    res.write(data)
    res.end()
}
})
}).listen(200) 