const fs = require('fs')
const bcrypt = require('bcrypt')

const register = (req, res) => {
    const userarr = JSON.parse(fs.readFileSync('./user.json', 'utf-8'))
    const name = req.body.name
    const password = req.body.password
    const email = req.body.email
    const hash = bcrypt.hashSync(password, 10)
    const newuser = { name, email, password: hash }
    userarr.push(newuser)
    fs.writeFileSync('./user.json', JSON.stringify(userarr))
    res.send("Registered Successfully")
}

module.exports = register
