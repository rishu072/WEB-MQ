const mongose = require('mongoose')

const userSchema = new mongose.Schema({
    name:{
        type:String,
    },
    email:{
        type:String,
    },
    password:{
        type:String,  
    },

})
const User = mongose.model('User',userSchema)
module.exports=User