const express = require('express');
const router = express.Router();
const inscripcionController = require('../controllers/inscripcionController'); 


router.post('/inscripciones', inscripcionController.createInscripcion);
router.get('/inscripciones', inscripcionController.listarInscripciones);
router.put('/inscripciones/:id', inscripcionController.actualizarInscripcion);
router.delete('/inscripciones/:id', inscripcionController.eliminarInscripcion);

module.exports = router;