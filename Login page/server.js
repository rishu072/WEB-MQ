const express=require('express')
const server=express()
const login=require('./controllers/login')
const register=require('./controllers/register')
const fs=require('fs')
const jwt=require('jsonwebtoken')
const cookieparser=require('cookie-parser')
const bcrypt=require('bcrypt')
const chabi="mynameissuresh"
const courses=JSON.parse(fs.readFileSync('./courses.json', 'utf-8'))
const mongoose=require('mongoose')
let user=JSON.parse(fs.readFileSync('./user.json', 'utf-8'))
server.use(express.json({ limit: '100kb' }));
server.use(cookieparser())

server.set('view engine','ejs')
server.use(express.static('public'))
server.use(express.urlencoded({ extended: true }))
server.get('/',(req,res)=>{
   res.send("Welcome");
})
server.get('/login',(req, res)=>{
    res.render('login.ejs')
})
server.get('/courses',(req, res)=>{   
    //  let user=null
    let islogged=false
    if(req.cookies.jwttoken!=undefined){
        try {
            const jwttoken=jwt.verify(req.cookies.jwttoken,chabi)
            const users=JSON.parse(fs.readFileSync('./user.json', 'utf-8'))
            user=users.find(u=>u.email==jwttoken.email)
            islogged=true
        } catch (error) {
            islogged=false
        }
    }
    const instructor=JSON.parse(fs.readFileSync('./instructor.json', 'utf-8'))
    res.render('courses.ejs',{instructors:instructor,users:user,islogged:islogged,allcourses:courses})
    
})

server.get('/home',(req, res)=>{
    let user=null
    let islogged=false
    if(req.cookies.jwttoken!=undefined){
        try {
            const jwttoken=jwt.verify(req.cookies.jwttoken,chabi)
            const users=JSON.parse(fs.readFileSync('./user.json', 'utf-8'))
            user=users.find(u=>u.email==jwttoken.email)
            islogged=true
        } catch (error) {
            islogged=false
        }
    }
    const instructor=JSON.parse(fs.readFileSync('./instructor.json', 'utf-8'))
    res.render('home.ejs',{instructors:instructor,users:user,islogged:islogged})
})

server.get('/enrolluser/:courseid',(req, res)=>{
    console.log(req.params.courseid)
    res.send("enroll user")
})

server.get('/profile',(req, res)=>{
    let user=null
    let islogged=false
    if(req.cookies.jwttoken!=undefined){
        try {
            const jwttoken=jwt.verify(req.cookies.jwttoken,chabi)
            const users=JSON.parse(fs.readFileSync('./user.json', 'utf-8'))
            user=users.find(u=>u.email==jwttoken.email)
            islogged=true
        } catch (error) {
            islogged=false
        }
    }
    res.render('profile.ejs',{users:user,islogged:islogged})
})

server.get('/register',(req, res)=>{
    res.render('register.ejs')
})
server.post('/register',register)
server.post('/login',login)

server.post("/userregister",async (req,res)=>{
    const userserr = JSON.parse(fs.readFileSync('./user.json', 'utf-8'))
    const hash = bcrypt.hashSync(req.body.password, 10);
    const newuser={
        name:req.body.username,
        password:hash
    }
    userserr.push(newuser)
    fs.writeFileSync('./user.json',JSON.stringify(userserr))
    res.redirect('/login')
})

mongoose.connect('mongodb://localhost:27017/brightpath_db').then(()=>{
    console.log("connected to mongodb")
})

server.listen(5000,()=>{
    console.log("http://localhost:5000")
})