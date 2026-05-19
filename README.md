# 🎓 Sistema de Gestión de Cursos (API REST)

Este proyecto es una API robusta construida con **Node.js** y **Express**, diseñada para gestionar usuarios, cursos e inscripciones utilizando **MongoDB** como base de datos. La aplicación implementa seguridad mediante "Guards" para controlar el acceso según el rol del usuario.

## 📁 Estructura del Proyecto

El proyecto sigue una arquitectura organizada para facilitar el mantenimiento:

* `controllers/`: Lógica de negocio para usuarios, cursos, inscripciones y autenticación.
* `models/`: Esquemas de datos definidos con Mongoose (Usuario, Curso, Inscripcion).
* `routes/`: Definición de los endpoints de la API.
* `guards/`: Middlewares de protección (`authGuard.js`) para validar roles y acceso.
* `config/`: Configuraciones de conexión a la base de datos y variables de entorno.
* `server.js`: Punto de entrada de la aplicación.

## 🛠️ Tecnologías Principales

* **Entorno de ejecución:** Node.js
* **Framework Web:** Express.js
* **Base de Datos:** MongoDB (vía Mongoose)
* **Seguridad:** Control de acceso basado en roles (RBAC)
* **Pruebas:** Postman

## 🔐 Reglas de Negocio y Seguridad

La API implementa restricciones de seguridad gestionadas en la capa de `guards/`:

* **Gestión de Cursos:** Solo los usuarios con el **rol de "Coordinador"** tienen permisos para crear, actualizar o eliminar cursos.
* **Visualización:** Estudiantes y otros roles pueden listar y ver detalles de los cursos, pero no modificarlos.
* **Inscripciones:** Se gestiona la relación entre usuarios y cursos mediante la colección de inscripciones.

## 🚀 Instalación y Ejecución

Sigue estos pasos para configurar el proyecto localmente:

1. **Clonar el repositorio:**
   ```bash
   git clone [https://github.com/Motinsillo/proyecto_gestion_cursos.git](https://github.com/Motinsillo/proyecto_gestion_cursos.git)
   cd proyecto_gestion_cursos


2. **Instalar Dependencias**
   npm install

3. **Configurar Variables de Entorno:**
   MONGO_URI=mongodb://localhost:27017/gestion_cursos_db
    PORT=3000
    JWT_SECRET = 111

4. **Iniciar el servidor:**
   node server.js
   El servidor se ejecutará por defecto en http://localhost:3000.