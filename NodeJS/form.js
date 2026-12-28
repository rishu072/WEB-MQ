const http = require('http')
const fs = require('fs')
const loginpage= fs.readFileSync('login.html','utf-8')
const homepage = fs.readFileSync('home.html','utf-8')
const coursespage = fs.readFileSync('courses.html','utf-8')
const allcourses = fs.readFileSync('courses.json','utf-8')
const members = fs.readFileSync('instructors.json','utf-8')
const registerpage = fs.readFileSync('register.html','utf-8')
const users = fs.readFileSync('users.json','utf-8')
const cookieparser = require('cookie-parser')
const express = require('express')

const server = express();

server.use(express.json({ limit: '100kb' }));
server.use(express.urlencoded({ extended: true }));
server.use(cookieparser())

server.get('/register',(req,res)=>{
    res.send(registerpage)
})




server.post('/register',(req,res)=>{
   console.log(req.body) 
    let usersarray = JSON.parse(users)
    let user = usersarray.find(usr=>usr.email == req.body.useremail)
    if(user != undefined){
        res.send("you are already registered")
    }else{
usersarray.push({
        id: usersarray.length +1,
        name: req.body.username,
        email: req.body.useremail,
        password: req.body.userpassword
    })
    fs.writeFileSync('users.json',JSON.stringify(usersarray),'utf-8')

    res.send("hogyay")
    }
    
})




server.post('/login',(req,res)=>{
    // console.log(req.body)
    console.log(req.cookies)
    res.send("login succesfull")



})
server.get('/login',(req,res)=>{
res.send(loginpage)
})


server.get('/home',(req,res)=>{
    res.send("bhagatshing")
})

server.get('/courses',(req,res)=>{
    res.send(coursespage)
})

server.get('/getallcourses',(req,res)=>{
    res.send(allcourses)
})

server.get('/getallmembers',(req,res)=>{
    res.send(members)
})

server.listen(5000,()=>{
    console.log("server is listening")
})

// const server = http.createServer((req,res)=>{
//     console.log(req.url)

//     if(req.url == "/home"){

//     res.end(homepage)

//     }else if(req.url=='/courses'){
//         res.end(coursespage)
//     }else if(req.url =='/getallcourses'){
//         res.end(allcourses)
//     }

// })

// server.listen(5000,()=>{
//     console.log("server sun raha hai")
// })