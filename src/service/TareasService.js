import { Router } from "express";

//Para ocupar el Route se crea una constante
const tareasRouter = Router();

//vamos a devolver jsons
//vamos a recibir datos por parametros de la url
//vamos a recibir datos por el body

const tareas = [
    {id: 1, nombre: "Tarea 1", completada: false}
]

//Generación de IDs: contador que siempre avanza.
//Se inicia en el id más alto existente + 1 y nunca baja, así que aunque se
//elimine una tarea su id no se vuelve a asignar a una tarea nueva.
let siguienteId = Math.max(0, ...tareas.map(t => t.id)) + 1

//Valida que el id de la URL sea un entero positivo (ej. "3", no "abc", "1.5" ni "-2")
//Devuelve el número o null si el formato es inválido
const parsearId = (valor) => {
    if(!/^\d+$/.test(valor)) return null
    const id = Number(valor)
    return id > 0 ? id : null
}

//Cuando manden una peticion al router se contestara con esto
//servicios
tareasRouter.get("/",(req,res)=>{
    //Forma de configurar las respuestas
    res.status(200) //Devuelve un status para la respuesta
        .json(tareas) //transformar a formato json la repuesta
})

//Consultar una tarea por ID
tareasRouter.get("/:id",(req,res)=>{
    const id = parsearId(req.params.id)
    if(id === null){
        res.status(400).json({error: "El id debe ser un número entero positivo"})
        return
    }

    const tarea = tareas.find(tarea => tarea.id === id)
    if(!tarea){
        res.status(404).json({error: "Tarea no encontrada"})
        return
    }

    res.status(200).json(tarea)
})

//Registrar una tarea (solo se recibe el nombre, completada inicia en false)
tareasRouter.post("/",(req,res)=>{
    //req.body puede venir undefined si no mandan JSON, por eso el || {}
    const {nombre} = req.body || {}

    if(nombre === undefined || nombre === null){
        res.status(400).json({error: "El nombre es requerido"})
        return
    }
    if(typeof nombre !== "string"){
        res.status(400).json({error: "El nombre debe ser un texto"})
        return
    }
    if(nombre.trim() === ""){
        res.status(400).json({error: "El nombre no puede estar vacío"})
        return
    }

    const nuevaTarea = {
        id: siguienteId++, //Se asigna el id actual y luego se incrementa el contador
        nombre: nombre.trim(),
        completada: false
    }
    tareas.push(nuevaTarea)

    res.status(201).json(nuevaTarea) //201 = recurso creado
})

tareasRouter.patch("/:id",(req,res)=>{ //en el parametro agregando un : significa que vamos a recibir un dato
    const id = req.params.id // .params es para sacar el dato de la ruta o url
    const {nombre,completada} = req.body //.body para sacar los datos del cuerpo de la peticion
    // {} desustructuracion de objetos sacar datos del objeto en constantes independientes
    if(!nombre || nombre.trim() === ""){
        res.status(400).json({error: "El nombre es requerido"})
        return
    }
    if(completada === undefined || completada === null){
        res.status(400).json({error: "La completada es requerida"})
        return
    }
    if(id===undefined || id === null){
        res.status(400).json({error: "El id es requerido"})
        return
    }
    console.log(id,nombre,completada)

    //Logica de negocio de nuestro servicio
    //buscar la tarea
    const tarea = tareas.find(tarea => tarea.id === parseInt(id))
    if(!tarea){
        res.status(400).json({error: "Tarea no encontrada"})
        return
    }
    //actualizar la tarea del arreglo
    tarea.nombre = nombre
    tarea.completada = completada
    res.status(200).json(tarea) //Devolvemos el arreglo de tarea
})

//Eliminar una tarea
tareasRouter.delete("/:id",(req,res)=>{
    const id = parsearId(req.params.id)
    if(id === null){
        res.status(400).json({error: "El id debe ser un número entero positivo"})
        return
    }

    const indice = tareas.findIndex(tarea => tarea.id === id)
    if(indice === -1){
        res.status(404).json({error: "Tarea no encontrada"})
        return
    }

    const [eliminada] = tareas.splice(indice, 1) //splice quita el elemento del arreglo y lo devuelve
    res.status(200).json({mensaje: "Tarea eliminada", tarea: eliminada})
})

//Lo exportamos para usarlo en cualquier otro archivo del proyecto
export default tareasRouter