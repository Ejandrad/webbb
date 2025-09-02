/*
  Web Service de ejemplo - app.js
  - Expone /api/usuarios (GET, POST, PUT, DELETE)
  - Usa PostgreSQL via pg y DATABASE_URL desde .env
*/
require('dotenv').config();
const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

// Rutas
const usuariosRouter = require('./routes/usuarios');
app.use('/api/usuarios', usuariosRouter);

// Health
app.get('/api/saludo', (req, res) => {
  res.json({ mensaje: 'Hola desde WebService en Render', fecha: new Date().toISOString() });
});

// Root
app.get('/', (req, res) => {
  res.json({ servicio: 'webservice-render-js', status: 'OK' });
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Error interno del servidor' });
});

app.listen(port, () => {
  console.log(`Servidor iniciado en puerto ${port}`);
});
