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
const path = require("path");
const homepage = fs.readFileSync(path.join(__dirname, "home.html"), "utf-8");

const server = http.createServer((req,res)=>{
    console.log(req.url)
    
    if(req.url == "/home"){
        res.end(homepage);
    }else if(req.url == "/about"){
        res.end("<h1>About Page</h1>");
    }else if(req.url == "/course"){
        res.end("<h1>Course Page</h1>");
    }else if(req.url == "/preivacy"){
        res.end("<h1>Privacy Page</h1>");
    }else if(req.url == "/team"){
        res.end("<h1>Team Page</h1>");
    }   
    res.end("<h1>404 Page Not Found</h1>");
})
server.listen(5001,()=>{
    console.log("Server is listening on port 5001");
})

