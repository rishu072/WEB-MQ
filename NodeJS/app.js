// function sayhello(){
//     console.log("Hello, World!");
// }
// function saybye(){
//     console.log("Goodbye, World!");
// }

// module.exports = {sayhello,saybye};

// const server = http.createServer((req,res)=>{
//     res.end("Hello World");
// })
// server.listen(5000,()=>{
//     console.log("Server is listening on port 5000");
// })

const http = require("http");
const fs = require("fs");
const homepage = fs.readFileSync("index.html","utf-8");

const server = http.createServer((req,res)=>{
    console.log(req.url)
    
    if(req.url == "/home"){
        res.end(homepage);
    }else if(req.url == "/about"){
        res.end("<h1>About Page</h1>");
    }
})
server.listen(5000,()=>{
    console.log("Server is listening on port 5000");
})

