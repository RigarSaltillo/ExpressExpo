const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// Conexión a la base de datos local
const db = new sqlite3.Database(path.join(__dirname, 'database', 'miApp.sqlite'), (err) => {
  if (err) {
    console.error('❌ Error al conectar con SQLite:', err.message);
  } else {
    console.log('✅ Conectado a SQLite');
  }
});

module.exports = db;