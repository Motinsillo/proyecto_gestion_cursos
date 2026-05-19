const mongoose = require("mongoose");

const cursoSchema = new mongoose.Schema({
    titulo :{
        type: String,
        required:true
    },
    descripcion: {
        type: String,
        required:true,
        unique:true
    },
    creditos: {
        type: Number,
        required:true,
        unique:true
    },
    horas: {
        type: Number,
        required:true
        
    }
});

module.exports = mongoose.model('Curso', cursoSchema);