const http = require('http')
const fs = require('fs')
const path = require('path')
const publicDir = path.join(__dirname, 'public')
const loginpage= fs.readFileSync(path.join(publicDir, 'login.html'),'utf-8')
const homepage = fs.readFileSync(path.join(publicDir, 'home.html'),'utf-8')
const coursespage = fs.readFileSync(path.join(publicDir, 'course.html'),'utf-8')
const profilepage = fs.readFileSync(path.join(publicDir, 'profile.html'),'utf-8')
const allcourses = fs.readFileSync('data.json','utf-8')
const members = fs.readFileSync('instructor.json','utf-8')
const registerpage = fs.readFileSync(path.join(publicDir, 'register.html'),'utf-8')
// let usersarray = JSON.parse(fs.readFileSync('users.json','utf-8'))
const cookieparser = require('cookie-parser')
const bcrypt=require('bcrypt')
const jwt=require('jsonwebtoken')
const chabi="mynameissuresh"
const register = require("./controllers/register.js")
const login = require("./controllers/login.js")
const express = require('express')
let orders=fs.readFileSync('enrollment.json','utf-8')

const server = express();

server.use(express.json({ limit: '100kb' }));
server.use(express.urlencoded({ extended: true }));
server.use(cookieparser())

server.use('/home',(req,res,next)=>{
    if(req.cookies.useremail){
        next()
    }else{
        res.redirect('/login')
    }
})

// server.use('/enrolluser',(req,res,next)=>{
//     if(req.cookies.useremail){
//         next()
//     }else{
//         res.redirect('/login')
//     }
// })

server.get('/register',(req,res)=>{
    res.send(registerpage)
})
server.get('/home.js',(req,res)=>{
    res.sendFile(path.join(publicDir, 'home.js'))
})
server.get('/course.js',(req,res)=>{
    res.sendFile(path.join(publicDir, 'course.js'))
})
server.get('/',(req,res)=>{
    res.redirect('/home')
})
server.post('/register',register)
server.post('/login',login)

server.get('/login',(req,res)=>{
res.send(loginpage)
})

server.get('/home',(req,res)=>{
    res.send(homepage)
})

server.get('/courses',(req,res)=>{
    res.send(coursespage)
})
server.get('/about',(req,res)=>{
    res.sendFile(path.join(publicDir, 'about.html'))
})
server.get('/privacy',(req,res)=>{
    res.sendFile(path.join(publicDir, 'preivacy.html'))
})
server.get('/team',(req,res)=>{
    res.sendFile(path.join(publicDir, 'team.html'))
})
server.get('/enrolluser',(req,res)=>{
    res.send("me aa gaya ")
})
server.post('/enrolluser',(req, res)=>{
    orders=fs.readFileSync('enrollment.json','utf-8')
    let enrollarr=JSON.parse(orders)
    let usersarray = JSON.parse(fs.readFileSync('users.json','utf-8'))
    let currentuser = usersarray.find(usr => usr.email == req.cookies.useremail)
    if(!currentuser) return res.redirect('/login')
    let newenroll={
        enrollmentid: enrollarr.length+1,
        userid: currentuser.id,
        courseid: req.body.courseid,
    }
    enrollarr.push(newenroll)
    fs.writeFileSync('enrollment.json',JSON.stringify(enrollarr),'utf-8')
    res.send("enrolled successfully")
})
server.get('/getallcourses',(req,res)=>{
    res.type('json').send(allcourses)
})

server.get('/getallmembers',(req,res)=>{
    res.type('json').send(members)
})

server.get('/profile',(req,res)=>{
    let usersarray = JSON.parse(fs.readFileSync('users.json','utf-8'))
    let currentuser = usersarray.find(usr => usr.email == req.cookies.useremail)
    if(!currentuser) return res.redirect('/login')
    res.send(profilepage.replace("{{username}}",currentuser.name).replace("{{useremail}}",currentuser.email))
})

server.listen(5000,()=>{
    console.log("http://localhost:5000")
})


