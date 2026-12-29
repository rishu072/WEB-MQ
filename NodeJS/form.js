const http = require('http')
const fs = require('fs')
const loginpage= fs.readFileSync('login.html','utf-8')
const homepage = fs.readFileSync('home.html','utf-8')
const coursespage = fs.readFileSync('course.html','utf-8')
const allcourses = fs.readFileSync('data.json','utf-8')
const members = fs.readFileSync('instructor.json','utf-8')
const registerpage = fs.readFileSync('register.html','utf-8')
let usersarray = JSON.parse(fs.readFileSync('user.json','utf-8'))
const cookieparser = require('cookie-parser')
const bcrypt = require('bcrypt')

const jwt=require('jsonwebtoken')
const chabi="mynameissuresh"
const express = require('express')

const server = express();

server.use(express.json({ limit: '100kb' }));
server.use(express.urlencoded({ extended: true }));
server.use(cookieparser())

server.use('/home',(req,res,next)=>{
    if(req.cookies){
        next()
    }else{
        res.redirect('/login')
    }
})

server.get('/register',(req,res)=>{
    res.send(registerpage)
})
server.post('/register',(req,res)=>{
   console.log(req.body) 
    let user = usersarray.find(usr=>usr.email == req.body.useremail)
    if(user != undefined){
        res.send("you are already registered")
    }else{
let hash = bcrypt.hashSync(req.body.userpassword,6)
usersarray.push({
        id: usersarray.length +1,
        name: req.body.username,
        email: req.body.useremail,
        password: hash
        // password: req.body.userpassword
    })
    fs.writeFileSync('users.json',JSON.stringify(usersarray),'utf-8')

    res.send("hogyay")
    }
    
})
server.post('/login',(req,res)=>{
    let currentuser=usersarray.find(usr=>usr.email ==req.body.useremail)
        console.log(comparision)
    if(currentuser!=undefined){
        let comparision = bcrypt.compareSync(req.body.userpassword,currentuser.password)
        if(comparision == true){
            let dibba=jwt.sign({useremail:currentuser.email},chabi,{expiresIn:'1d'})
            res.cookie('jwttoken', dibba, {maxAge:30000, httpOnly:true})
            // res.cookie('useremail',currentuser.email,{maxAge:30000,sameSite:'strict'})
            res.send("Login succesfull")
        }
        else{
            res.send("password is incorrect")
        }
    }
    else{
        res.send("register karke aa");
    }
  console.log(req.cookies)
})
server.get('/login',(req,res)=>{
res.send(loginpage)
})




server.get('/home',(req,res)=>{
    res.send(homepage)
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