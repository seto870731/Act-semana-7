import bcrypt from 'bcrypt';
import mysql from 'mysql2';

// 1) Conexión a MySQL
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',      // por defecto en XAMPP
  password: '',      // por defecto suele ir vacío
  database: 'biblioteca'
});

db.connect((err) => {
  if (err) {
    console.error('Error conectando a la base de datos:', err.message);
    return;
  }
  console.log('Conectado a la base de datos MySQL.');
});

// 2) Datos del usuario de prueba a registrar
const saltRounds = 10;          // costo del hash (seguridad vs rendimiento)
const usuario = 'juan';
const password = 'contraseña123';

// 3) Hash de la contraseña y guardado en BD
bcrypt.hash(password, saltRounds, (err, hash) => {
  if (err) {
    console.error(err.message);
  }

  // Consulta con placeholders (?) => evita inyección SQL
  db.query(
    'INSERT INTO usuarios (usuario, password) VALUES (?, ?)',
    [usuario, hash],
    (err, results) => {
      if (err) {
        console.error('Error insertando usuario:', err.message);
      } else {
        console.log('Usuario registrado en la base de datos.');
      }
      // 4) Cerrar conexión
      db.end();
    }
  );
});
