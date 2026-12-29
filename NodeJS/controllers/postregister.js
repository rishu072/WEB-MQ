{
   console.log(req.body) 
    let user = usersarray.find(usr=>usr.email == req.body.useremail)
    if(user != undefined){
        res.send("you are already registered")
    }else{
let hash = bcrypt.hashSync(req.body.userpassword,6)
usersarray.push({
        id: usersarray.length +1,
        name: req.body.username,
        email: req.body.useremail,
        password: hash
        // password: req.body.userpassword
    })
    fs.writeFileSync('users.json',JSON.stringify(usersarray),'utf-8')

    res.send("hogyay")
    }
    
}
