const mongoose  = require("mongoose")

const User=require("./userModel")

mongoose.connect("mongodb://127.0.0.1:27017/iamharshini").then(()=>{
    console.log("Connection Success using mongoose")
}).catch(()=>{
    console.log("Error of connection")
})
const myinp=new User ({
    name:"harshini",
    age:23,
    city:'karur',
    addr:"no.15,krishnanagar,4th street,gandhigramam"
})
myinp.save().then(()=>{
    console.log("success")
})
.catch((err)=>{
    console.log("error:",err)
})


