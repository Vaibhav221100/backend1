require('dotenv').config()
const express=require('express')
const app=express()
const port=3000
app.get('/login',(req,res)=>{
    res.send("helloo vaibhav")
})
app.listen(process.env.PORT,()=>{
    console.log(`chal raha h theek se ${port} is vale port par`)
})