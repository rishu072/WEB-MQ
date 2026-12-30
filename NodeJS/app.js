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
const homepage = fs.readFileSync(path.join(__dirname, "public", "home.html"), "utf-8");
const aboutpage = fs.readFileSync(path.join(__dirname, "public", "about.html"), "utf-8");
const coursepage = fs.readFileSync(path.join(__dirname, "public", "course.html"), "utf-8");
const privacypage = fs.readFileSync(path.join(__dirname, "public", "preivacy.html"), "utf-8");
const teampage = fs.readFileSync(path.join(__dirname, "public", "team.html"), "utf-8");
const profilepage = fs.readFileSync(path.join(__dirname, "public", "profile.html"), "utf-8");
const homeScript = fs.readFileSync(path.join(__dirname, "public", "home.js"), "utf-8");
const courseScript = fs.readFileSync(path.join(__dirname, "public", "course.js"), "utf-8");
const data = fs.readFileSync(path.join(__dirname, "data.json"), "utf-8");


const server = http.createServer((req,res)=>{
    console.log(req.url);
    
    if(req.url == "/home"){
        res.writeHead(200, {"Content-Type": "text/html; charset=utf-8"});
        res.end(homepage);
    }
    else if(req.url == "/about"){
        res.writeHead(200, {"Content-Type": "text/html; charset=utf-8"});
        res.end(aboutpage);
    }
    else if(req.url == "/course"){
        res.writeHead(200, {"Content-Type": "text/html; charset=utf-8"});
        res.end(coursepage);
    }
    else if(req.url == "/courses"){
        res.writeHead(301, {"Location": "/course"});
        res.end();
    }
    else if(req.url == "/privacy" || req.url == "/preivacy"){
        res.writeHead(200, {"Content-Type": "text/html; charset=utf-8"});
        res.end(privacypage);
    }
    else if(req.url == "/team"){
        res.writeHead(200, {"Content-Type": "text/html; charset=utf-8"});
        res.end(teampage);
    }
    else if(req.url == "/home.js"){
        res.writeHead(200, {"Content-Type": "text/javascript; charset=utf-8"});
        res.end(homeScript);
    }
    else if(req.url == "/course.js"){
        res.writeHead(200, {"Content-Type": "text/javascript; charset=utf-8"});
        res.end(courseScript);
    }
    else if(req.url == "/profile"){
        res.writeHead(200, {"Content-Type": "text/html; charset=utf-8"});
        res.end(profilepage);
    }
    else if (req.url == "/data"){
        res.writeHead(200,{"Content-Type":"application/json; charset=utf-8"});
        res.end(data);
    }
    else {
        res.writeHead(404, {"Content-Type":"text/plain; charset=utf-8"});
        res.end("404 Page Not Found");
    }
})

server.listen(5001,()=>{
    console.log("Server is listening on port 5001");
})

