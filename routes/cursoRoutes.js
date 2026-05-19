// rutas que el cliente pondra para que me envie la info que necesita, actualizar, eliminar , etc

/*const express = require('express'); //guardando lo que importo de libreria express
const router = express.Router();  


const {
    createCurso,listarCursos,actualizarCurso,eliminarCurso
} = require('../controllers/cursoController');


router.post('/curso', createCurso);
router.get('/curso',listarCursos);
router.put('/curso/:id', actualizarCurso);
router.delete('/curso/:id', eliminarCurso);

module.exports = router;*/

const express = require('express');
const router = express.Router();
const cursoController = require('../controllers/cursoController');
const { permisoPara } = require('../guards/authGuard'); 


router.get('/cursos', cursoController.listarCursos); 


router.post('/cursos', permisoPara(['coordinador']), cursoController.createCurso); 
router.put('/cursos/:id', permisoPara(['coordinador']), cursoController.actualizarCurso); 
router.delete('/cursos/:id', permisoPara(['coordinador']), cursoController.eliminarCurso); 

module.exports = router;