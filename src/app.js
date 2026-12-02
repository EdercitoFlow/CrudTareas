//Configuración de nuestro servidor
//Se importan librerias para la configuracion
import express from "express"; //
import cors from "cors"; //Navegadores cuando hacen peticiones no sean bloqueados
import tareasRouter from "./service/TareasService.js"; //Importamos el router de tareas siempre con la extension del archivo

//Constancia de express
const app = express();

app.use(cors()) //.Use para configurar cors automaticamente

app.use(express.json()) //Configurar que el proyecto pueda leer los archivos de tipo JSON

//Configurar una ruta de servicio para que nos ayude a saber si esta funcionando la app
app.get("/",(req,res)=>{ //Solo configuramos la ruta base, por eso solo dejamos la "/", agregamos req de request y res de response
    res.send("Hola mundo desde mi servidor de express") //Usamos res.send porque es response.send y mandamos lo que queremos enviar
}) 

app.use("/tareas", tareasRouter) //Aca en el primer parametro ya va el nombre

//Vamos a exportar la const de app para que se agregue a index.js
export default app;