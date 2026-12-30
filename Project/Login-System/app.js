const fs = require('fs');
const express = require('express');

const server = express();

server.set('view engine', 'ejs');

server.get('/home', (req, res) => {
    res.render('home.ejs');
});
server.get('/course', (req, res) => {
    res.render('course.ejs',{name:"rishu"});
});

server.listen(3000, () => {
    console.log('Server is running on port 3000');
});