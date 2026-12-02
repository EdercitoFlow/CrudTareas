console.log("Hola mundo, con cambios")

//npm init -y (iniciar proyecto)
//npm install express (instalar el framework)
//creamos nuestro comando dev (iniciar nuevo proyecto)
//type: commonJS a module (para modificar el tipo de importacion)
//se creo la carpeta src y dentro index.js
//npm install cors dotenv
//npm run dev para correrlo

//Importamos app 
import app from "./app.js"
import "dotenv/config";

//Para inicializar
app.listen(process.env.PORT, ()=>{
    console.log("El servidor ya esta corriendo en el puerto : "+process.env.PORT)
})

//