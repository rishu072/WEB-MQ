const express = require('express');
const fs = require('fs');
const path = require('path');

const coursespage = fs.readFileSync(path.join(__dirname, '../views/courses.html'), 'utf-8');
const allcourses = fs.readFileSync(path.join(__dirname, '../views/allcourses.html'), 'utf-8');

const server = express();

server.get('/courses', (req, res) => {
    res.send(coursespage);
});

server.get('/allcourses', (req, res) => {
    res.send(allcourses);
}); 
server.listen(3000, () => {
    console.log('Server is running on port 3000');
});
