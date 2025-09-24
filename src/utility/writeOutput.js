const fs  = require('fs')
const path = require('path')

function writeOutputFile(fileName,data){
    const filePath = path.join(__dirname,`../outputs/${fileName}`)
    fs.writeFile(filePath,JSON.stringify(data,null,2),(err)=>{
        if(err){
            console.log(`Failed to write ${filePath}`);
            
        }
        else{
            console.log(`output written to ${filePath} `);
            
        }
    })
    
}
module.exports = writeOutputFile