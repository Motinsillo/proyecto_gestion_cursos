//como esto es lo primero que se exponga tiene que llamar a todos 

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
require('dotenv').config();

const conectarDB = require('./config/database');
const usuarioRoutes = require('./routes/usuarioRoutes');
const cursoRoutes = require('./routes/cursoRoutes');
const authRoutes = require('./routes/authRoutes'); 
const inscripcionesRoutes = require('./routes/inscripcionesRoutes')

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json({ limit: '10kb' }));

async function iniciarServidor() {
  await conectarDB();

  app.use('/api', usuarioRoutes);
  app.use('/api', cursoRoutes);
  app.use('/api', authRoutes);
  app.use('/api', inscripcionesRoutes);

  const PORT = process.env.PORT || 3000;

  app.listen(PORT, () => {
    console.log(`Servidor ejecutandose en puerto ${PORT}`);
  });
}

iniciarServidor();
