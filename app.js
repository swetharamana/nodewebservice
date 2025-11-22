const express=require('express')
const bodyParser=require('body-parser')
const logger=require('./loggers1')
const app=express()
//app.use(bodyParser.json())



app.post('/register',(req,res)=>{
    const{username,email}=req.body
    //validation
    if(!username||!email){
        logger.error('Validation failed:username and email are reuired')
        return res.status(400).json({error:'Username and Email Required'})
    }
    if(!email.includes('@')){
        logger.warn('Validation warning:Invalid email')
        return res.status(400).json({error:'Invalid Email'})
    }
    //simulate successful registration
    logger.info(`User ${username} registered successfully`)
    res.status(200).json({message:`Welcome, ${username}`})
})
//error handling in middleware
app.use((err,req,res,next)=>{
    logger.error(`Unhandled Error:${err.message}`)
    res.status(500).json({error:'Internal Server Error'})

})
app.listen(3300,()=>{
    logger.info(`Server Running on 3300 port`)
})