const jwt = require('jsonwebtoken'); 

exports.permisoPara = (rolesPermitidos) => { 
    return (req, res, next) => {
        const authHeader = req.header('Authorization');
        if (!authHeader) return res.status(401).json({ error: 'No hay token, acceso denegado' });

        const token = authHeader.split(' ')[1];

        try {
            const cifrado = jwt.verify(token, process.env.JWT_SECRET);
            req.usuario = cifrado; 

            
            if (rolesPermitidos.includes(cifrado.rol)) {
                next(); 
            } else {
                res.status(403).json({ error: `Acceso denegado para el rol: ${cifrado.rol}` });
            }
        } catch (error) {
            res.status(400).json({ error: 'Token no válido' });
        }
    };
};