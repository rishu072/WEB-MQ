const path = require('path')
const express = require('express')
const fs = require('fs')
const cookieParser = require('cookie-parser')
const jwt = require('jsonwebtoken')

const server = express()
const jwtSecret = process.env.JWT_SECRET || 'mynameissuresh'
const instructor = JSON.parse(fs.readFileSync(path.join(__dirname, 'Instructor.json'), 'utf-8'))

server.set('views', path.join(__dirname, 'views'))
server.set('view engine', 'ejs')
server.use(express.urlencoded({ extended: true }))
server.use(cookieParser())

server.use(express.static(path.join(__dirname, 'public')))

server.get('/', (req, res) => {
    res.send("Welcome")
})

server.get('/login', (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'NodeJS', 'public', 'login.html'))
})

server.get('/course', (req, res) => {
    const courses = JSON.parse(fs.readFileSync(path.join(__dirname, 'courses.json'), 'utf-8'))
    res.render('course.ejs', { allcourses: courses, isloggedin: false, user: {} })
})

server.get('/home', (req, res) => {
    if (req.cookies.jwttoken !== undefined) {
        try {
            const jwtunbox = jwt.verify(req.cookies.jwttoken, jwtSecret)
            res.render('home.ejs', { instructors: instructor, user: jwtunbox })
        } catch (error) {
            res.redirect('/login')
        }
    } else {
        res.redirect('/login')
    }
})

server.get('/register', (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'NodeJS', 'public', 'register.html'))
})

server.listen(5000, () => {
    console.log("http://localhost:5000")
})