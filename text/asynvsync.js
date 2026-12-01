const fs = require('fs');
fs.readFile('html/from.html','utf-8',(err,data)=>{
    if (err){
        return false
    }
    console.log(data);
    
})
console.log("end script");
