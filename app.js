//inportamos expres para que ejecute nustra pagina 
const express=require("express");
//Declaramos expres para nuetra pagina 
const app = express();
const path = require('path');
const db = require('./db');

app.use(express.urlencoded({ extended: true }));

//Le indicamos a ejs que busque las views ejs
app.set("view engine","ejs")

app.use(express.static(path.join(__dirname,'public')));

app.get("/Juan", (req,res)=>{
    res.send("Chao Juan")
})


app.get("/inicio",(req,res)=>{
    res.render("inicio")
})

app.get("/Stock",(req,res)=>{
    const randomId=Math.floor(Math.random() * 3) + 1;
        console.log("Se mando la alerta en Stock = ",randomId)
    res.render("Stock" ,{idAlerta : randomId})
})

/*app.get("/Servicios",(req,res)=>{
    const randomId=Math.floor(Math.random() * 3) + 1;
    console.log("Se mando la alerta en Servicios = ",randomId)
    res.render("Servicios",{ idAlerta : randomId })
})
*/
app.get("/Servicios",(req,res)=>{
    const randomId=Math.floor(Math.random() * 3) + 1;
    console.log("Se mando la alerta en Servicios = ",randomId)
   // res.render("Servicios",{ idAlerta : randomId })
    db.all("SELECT * FROM servicios", [], (err, rows) => {
    if (err) {
      console.error(err.message);
      res.status(500).send("Error al consultar los servicios");
    } else {
      res.render("Servicios", { servicios: rows, idAlerta : randomId  });
    }
  });
})

//Creamos una Tabla 
db.run(`
    CREATE TABLE IF NOT EXISTS servicios(
    idServicio INTEGER PRIMARY KEY AUTOINCREMENT,
    presupuesto text,
    fecha text
    )    

    `);

app.get('/servicios', (req, res) => {
  res.render('servicios'); 
});

app.post('/servicios', (req, res) => {
  const { presupuesto, fecha } = req.body;

  db.run(
    `INSERT INTO servicios (presupuesto, fecha) VALUES (?, ?)`,
    [presupuesto, fecha],
    function (err) {
      if (err) {
        console.error(err.message);
        res.status(500).send("Error al insertar servicio");
      } else {
        console.log(`                                                                                                                                                                                                                                                                                                                                                                       \u2705 Servicio agregado con id ${this.lastID}`);
        res.redirect('/servicios'); // redirige al formulario
      }
    }
  );
});

app.listen(3000,(req,res)=>{
    console.log("Hola mundo")
})