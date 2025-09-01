//inportamos expres para que ejecute nustra pagina 
const express=require("express")
//Declaramos expres para nuetra pagina 
const app = express()
const path = require('path');


//Le indicamos a ejs que busque las views ejs
app.set("view engine","ejs")

app.use(express.static(path.join(__dirname,'public')));

app.get("/Juan", (req,res)=>{
    res.send("Chao Juan")
})


app.get("/inicio",(req,res)=>{
    res.render("inicio")
})

app.get("/Alumnos",(req,res)=>{
    res.render("Alumnos")
})

app.get("/Profesores",(req,res)=>{
    res.render("Profesores")
})

app.listen(3000,(req,res)=>{
    console.log("Hola mundo")
})