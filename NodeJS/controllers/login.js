const fs = require('fs')
const bcrypt = require('bcrypt')

const login = (req, res) => {
    let usersarray = JSON.parse(fs.readFileSync('users.json', 'utf-8'))
    let user = usersarray.find(usr => usr.email == req.body.email)
    if (user && bcrypt.compareSync(req.body.password, user.password)) {
        res.cookie('useremail', user.email)
        res.redirect('/home')
    } else {
        res.send("wrong email or password")
    }
}
module.exports = login
