//Cross site scripting-XSS
const express=require('express')
const bodyparser=require('body-parser')
const escape=require('escape-html')
const app=express()
app.use(bodyparser.urlencoded({extended:true}))
app.get('/',(req,res)=>{
    res.send(`
        <form action="/script" method="post">
        <input type="text" name="message"/>
        <button>POST</button>
        </form>
        `)
})
app.post('/script',(req,res)=>{
    res.send(`Hi ${escape(req.body.message)}`)
})
app.listen(3080,()=>console.log("server Listening"))