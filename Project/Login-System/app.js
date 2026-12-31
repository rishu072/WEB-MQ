const express=require('express')
const server=express()
const login=require('./controllers/login')
const register=require('./controllers/register')
const fs=require('fs')

server.set('view engine','ejs')
server.use(express.urlencoded({ extended: true }))
server.get('/',(req,res)=>{
   res.send("Welcome");
})
server.get('/login',(req, res)=>{
    res.render('login.ejs')
})
server.get('/courses',(req, res)=>{
    const courses=JSON.parse(fs.readFileSync('./courses.json', 'utf-8'))
    res.render('courses.ejs',{allcourses:courses})
})

server.get('/home',(req, res)=>{
    const instructor=JSON.parse(fs.readFileSync('./instructor.json', 'utf-8'))
    res.render('home.ejs',{instructors:instructor})
})


server.get('/register',(req, res)=>{
    res.render('register.ejs')
})
server.post('/register',register)

server.post('/login',login)

server.listen(5000,()=>{
    console.log("http://localhost:5000")
})