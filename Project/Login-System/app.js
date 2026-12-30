const fs = require('fs');
const express = require('express');

const server = express();

sever.set('view engine', 'ejs');

server.get('/', (req, res) => {
    res.render('home.ejs');
})

server.listen(3000, () => {
    console.log('Server is running on port 3000');
})
