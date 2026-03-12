const express = require('express');
const mysql = require('mysql2');

const app = express();
const PORT = 3000;

const db = mysql.createConnection({
  host: 'db',
  user: 'root',
  password: 'root123',
  database: 'holamundo'
});

db.connect((err) => {
  if (err) {
    console.error('Error conectando a MySQL:', err);
    return;
  }
  console.log('✅ Conectado a MySQL!');
});

app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8">
      <title>Hola Mundo Node + MySQL</title>
      <style>
        body { font-family: Arial, sans-serif; text-align: center; margin-top: 80px; background: #f0f0f0; }
        .card { background: white; padding: 40px; border-radius: 12px; display: inline-block; box-shadow: 0 4px 12px rgba(0,0,0,0.1); }
        h1 { color: #2c3e50; }
        p { color: #27ae60; font-size: 18px; }
      </style>
    </head>
    <body>
      <div class="card">
        <h1>🌍 Hola Mundo</h1>
        <p>✅ Node.js conectado a MySQL</p>
        <p>Base de datos: <strong>holamundo</strong></p>
      </div>
    </body>
    </html>
  `);
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});