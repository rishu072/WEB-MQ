
const fs = require('fs')
let usersarray = JSON.parse(fs.readFileSync('users.json','utf-8'))

const bcrypt=require('bcrypt')
const jwt=require('jsonwebtoken')
const chabi="mynameissuresh"



const register=(req,res)=>{
   console.log(req.body) 
    let user = usersarray.find(usr=>usr.email == req.body.useremail)
    if(user != undefined){
        res.send("you are already registered")
    }else{
const hash=bcrypt.hashSync(req.body.userpassword,7)
usersarray.push({
        id: usersarray.length +1,
        name: req.body.username,
        email: req.body.useremail,
        password: hash
    })
    fs.writeFileSync('users.json',JSON.stringify(usersarray),'utf-8')

    res.send("hogyay")
    }
}
module.exports=register;
