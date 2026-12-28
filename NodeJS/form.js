const express=require('express')
const cookieParser=require('cookie-parser')
const server=express();
const fs=require('fs');

const form=fs.readFileSync(__dirname+'/register.html','utf-8')
const loginpage=fs.readFileSync(__dirname+'/login.html','utf-8')

server.use(cookieParser())
server.use(express.json({limit:'100kb'}))
server.use(express.urlencoded({extended:true,limit:'100kb'}))
server.get('/register',(req,res)=>{
    res.send(form)
})

server.post('/login',(req,res)=>{
    let currentuser=JSON.parse(users).find(usr=>usr.email == req.body.useremail)
    if(currentuser != undefined){
        if(currentuser.password == req.body.userpassword){
            res.cookie('useremail',currentuser.email,{maxAge:3000})
            res.send('Enter your right password')
        }
    }
})

server.post('/register',(req, res)=>{
    console.log(req.body)
    let userarr=JSON.parse(fs.readFileSync(__dirname+'/user.json','utf-8'))
    
    let user = userarr.find(user=>user.email == req.body.useremail)
    if(user != undefined){
        res.send('User already exists')
        return
    }else{
     userarr.push({id:userarr.length+1,
        name:req.body.username,
        email:req.body.useremail,
        password:req.body.password
    })
    fs.writeFileSync(__dirname+'/user.json',JSON.stringify(userarr),'utf-8')
    res.send('Server received the data successfully')   
    }
})
server.listen(5100)
