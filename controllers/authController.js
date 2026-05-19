const Usuario = require('../models/Usuario');
const jwt = require('jsonwebtoken');

exports.login = async (req, res) => {
    try {
        const { correo, contrasena } = req.body;

        // Buscamos al usuario por correo
        const usuario = await Usuario.findOne({ correo });
        if (!usuario) 
            return res.status(404).json({ error: 'Usuario no encontrado' });

        // Verificamos la contraseña (asumiendo que es texto plano por ahora para tu tarea)
        if (usuario.contrasena !== contrasena) {
            return res.status(401).json({ error: 'Contraseña incorrecta' });
        }

        // GENERAMOS EL TOKEN 
        const token = jwt.sign(
            { id: usuario._id, rol: usuario.rol }, 
            process.env.JWT_SECRET, 
            { expiresIn: '2h' }
        );

        res.json({ mensaje: 'Login exitoso', token, rol: usuario.rol });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};