const mongoose = require('mongoose');

const inscripcionSchema = new mongoose.Schema({
    nombreEstudiante: { 
        type: String, 
        required: true 
    },
    correoEstudiante: { 
        type: String, 
        required: true 
    },
    nombreCurso: { 
        type: String, 
        required: true 
    },
    estado: { 
        type: String, 
        default: 'activo' 
    }
});

module.exports = mongoose.model('Inscripcion',inscripcionSchema ,'inscripciones');
