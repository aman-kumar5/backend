const express =require("express")
const app = express()
app.get("/",(req,res)=>{
    res.send("Hello World")
})
app.get("/about",(req,res)=>{
    res.send("About Us hello i am aaman")
})
app.listen(3000)