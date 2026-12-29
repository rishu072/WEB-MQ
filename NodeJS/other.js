function sayhello(){
    console.log("Hello, World!");
}
function saybye(){
    console.log("Goodbye, World!");
}

module.exports = {sayhello,saybye};

const http = require("http")

const server = http.createServer((req,res)=>{
    res.end("Hello World");
})
server.listen(5000,()=>{
    console.log("Server is listening on port 5000");
})