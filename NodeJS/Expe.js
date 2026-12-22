const coursespage = fs.readfileSync(path.join(__dirname, '../views/courses.html'), 'utf-8');
const allcourses = fs.readfileSync(path.join(__dirname, '../views/allcourses.html'), 'utf-8');

const courses = require('express')
const server = express.Router();

server.get('/courses', (req, res) => {
    res.send(coursespage);
});

server.get('/allcourses', (req, res) => {
    res.send(allcourses);
}); 
server.lisiten(3000, () => {
    console.log('Server is running on port 3000');
})
