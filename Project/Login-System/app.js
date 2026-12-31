const path = require('path')
const express = require('express')
const fs = require('fs')

const server = express()

server.set('views', path.join(__dirname, 'views'))
server.set('view engine', 'ejs')
server.use(express.urlencoded({ extended: true }))

server.get('/', (req, res) => {
    res.send("Welcome")
})

server.get('/login', (req, res) => {
    res.render('login.ejs')
})

server.get('/courses', (req, res) => {
    const courses = JSON.parse(fs.readFileSync(path.join(__dirname, 'courses.json'), 'utf-8'))
    res.render('course.ejs', { allcourses: courses })
})

server.get('/home', (req, res) => {
    const instructor = JSON.parse(fs.readFileSync(path.join(__dirname, 'Instructor.json'), 'utf-8'))
    res.render('home.ejs', { instructors: instructor })
})

server.get('/register', (req, res) => {
    res.render('register.ejs')
})

server.listen(5000, () => {
    console.log("http://localhost:5000")
})