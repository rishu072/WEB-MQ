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
const aboutpage = fs.readFileSync(path.join(__dirname, "about.html"), "utf-8");
const coursepage = fs.readFileSync(path.join(__dirname, "course.html"), "utf-8");
const privacypage = fs.readFileSync(path.join(__dirname, "privacy.html"), "utf-8");
const teampage = fs.readFileSync(path.join(__dirname, "team.html"), "utf-8");
const data = fs.readFileSync(path.join(__dirname, "data.json"), "utf-8");


const server = http.createServer((req,res)=>{
    console.log(req.url)
    
    if(req.url == "/home"){
        res.end(homepage);
    }
    else if(req.url == "/about"){
        res.end("About Page");
    }
    else if(req.url == "/course"){
        res.end("Course Page");
    }
    else if(req.url == "/preivacy"){
        res.end("Privacy Page");
    }
    else if(req.url == "/team"){
        res.end("Team Page");
    }
    else if (req.url == "/data"){
        res.writeHead(200,{"Content-Type":"application/json"});
        res.end(data);
    }   
    res.end("404 Page Not Found");
})

server.listen(5001,()=>{
    console.log("Server is listening on port 5001");
})

