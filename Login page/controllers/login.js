const fs = require('fs')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const chabi = "mynameissuresh"

const login = (req, res) => {
    const userarr = JSON.parse(fs.readFileSync('./user.json', 'utf-8'))
    const email = req.body.email
    const password = req.body.password
    const user = userarr.filter((u) => u.email == email)
    if (user.length > 0) {
        const result = bcrypt.compareSync(password, user[0].password)
        if (result) {
            const token = jwt.sign({ email: user[0].email, name: user[0].name }, chabi, { expiresIn: '1d' })
            res.cookie('jwttoken', token, { httpOnly: true })
            res.redirect('/home')
        } else {
            res.send("Galat password")
        }
    } else {
        res.send("Not registered")
    }
}

module.exports = login
