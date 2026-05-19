// rutas que el cliente pondra para que me envie la info que necesita, actualizar, eliminar , etc

/*const express = require('express'); //guardando lo que importo de libreria express
const router = express.Router();  


const {
    createUsuario,listarUsuarios,actualizarUsuario,eliminarUsuario
} = require('../controllers/usuarioController');

router.post('/usuarios', createUsuario);
router.get('/usuarios',listarUsuarios);
router.put('/usuarios/:id', actualizarUsuario);
router.delete('/usuarios/:id', eliminarUsuario);

module.exports = router;*/

const express = require('express');
const router = express.Router();
const usuarioController = require('../controllers/usuarioController');
const { permisoPara } = require('../guards/authGuard'); 

// Solo el coordinador puede ver, crear, editar o borrar usuarios
router.get('/usuarios', permisoPara(['coordinador']), usuarioController.listarUsuarios);
router.post('/usuarios', permisoPara(['coordinador']), usuarioController.createUsuario); 
router.put('/usuarios/:id', permisoPara(['coordinador']), usuarioController.actualizarUsuario); 
router.delete('/usuarios/:id', permisoPara(['coordinador']), usuarioController.eliminarUsuario); 

module.exports = router;