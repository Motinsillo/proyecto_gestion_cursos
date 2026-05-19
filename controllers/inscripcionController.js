// controllers/inscripcionController.js
const Inscripcion = require('../models/Inscripcion'); // Conectando el schema con el controller

exports.createInscripcion = async (req, res) => {
    try {
        const nueva = await Inscripcion.create(req.body);
        res.status(201).json(nueva);
    } catch (error) {
        res.status(400).json({
            error: error.message
        });
    }
}

exports.listarInscripciones = async (req, res) => {
    try {
        const inscripciones = await Inscripcion.find();
        res.json(inscripciones);
    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
}

exports.actualizarInscripcion = async (req, res) => {
    try {
        const actualizada = await Inscripcion.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );
        res.status(200).json(actualizada);
    } catch (error) {
        res.status(400).json({
            error: error.message
        });
    }
}

exports.eliminarInscripcion = async (req, res) => {
    try {
        await Inscripcion.findByIdAndDelete(req.params.id);
        res.json({ mensaje: "Inscripción eliminada" });
    } catch (error) {
        res.status(400).json({
            error: error.message
        });
    }
}