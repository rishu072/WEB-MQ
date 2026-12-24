const express = require('express');
const fs = require('fs');
const path = require('path');

const coursesPage = fs.readFileSync(path.join(__dirname, 'course.html'), 'utf-8');

const server = express();

server.get('/courses', (req, res) => {
    res.type('html').send(coursesPage);
});

server.get('/allcourses', (req, res) => {
    res.type('html').send(coursesPage);
});
server.get

server.listen(3000, () => {
    console.log('Server is running on port 3000');
});
