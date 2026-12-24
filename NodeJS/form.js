const express=require('express')
const server=express();
const fs=require('fs');

const form=fs.readFileSync('./register.html','utf-8')
const data=fs.readFileSync('./user.json','utf-8')

server.use(express.json({limit:'100kb'}))
server.use(express.urlencoded({extended:true,limit:'100kb'}))
server.get('/register',(req,res)=>{
    res.send(form)
})
server.post('/register',(req, res)=>{
    console.log(req.body)
    let userarr=JSON.parse(data)
    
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
    fs.writeFileSync('user.json',JSON.stringify(userarr),'utf-8')
    res.send('Server received the data successfully')   
    }
})
server.listen(5100)
