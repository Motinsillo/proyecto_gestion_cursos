//este archivo expone toda la informacion al cliente (la persona que consulta)

const Curso = require('../models/Curso');

exports.createCurso = async(req, res) => {

    try {
        const nuevo= await Curso.create(req.body);
        res.status(201).json(nuevo);
    } catch (error) {
        res.status(400).json({
            error:error.message
        })
        
    }
}

exports.listarCursos = async(req,res) =>{
    try {
        const usuarios = await Curso.find();
        res.json(usuarios);
    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    
    }
}

exports.actualizarCurso = async(req,res) =>{
    try {
        const actualizado = await Curso.findByIdAndUpdate(
            req.params.id,
            req.body,
            {new: true}
            
        );

        res.status(200).json(actualizado);
    } catch (error) {
         res.status(400).json({
            error: error.message
        });
    }
}

exports.eliminarCurso = async (req, res)=>{
    try {
        await Curso.findByIdAndDelete(req.params.id);
        res.json({mensaje: "Curso Eliminado"});
    } catch (error) {
         res.status(400).json({
            error: error.message
        });
    }
}