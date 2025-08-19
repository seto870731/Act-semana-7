import express from 'express';
import mysql from 'mysql2';
import cors from 'cors';
import bcrypt from 'bcrypt';
import path from 'path';

const app = express();
const port = 3001;

app.use(cors());           // habilita CORS por si sirves front y back aparte
app.use(express.json());   // parsea JSON del body

// Servir archivos estáticos (index.html) desde la carpeta del proyecto
const __dirname = path.resolve();
app.use(express.static(__dirname));

// Conexión a MySQL
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'biblioteca'
});

db.connect((err) => {
  if (err) {
    console.error('Error conectando a la base de datos:', err.message);
    return;
  }
  console.log('Conectado a la base de datos MySQL.');
});

// Ruta de login
app.post('/api/login', (req, res) => {
  const { usuario, password } = req.body;

  // 1) Buscar el usuario
  db.query('SELECT * FROM usuarios WHERE usuario = ?', [usuario], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });

    if (results.length === 0) {
      // 2) No existe: respuesta genérica (no revelar si el usuario existe)
      return res.status(401).json({ message: 'Usuario no encontrado' });
    }

    const user = results[0];

    // 3) Comparar la contraseña enviada con el hash almacenado
    bcrypt.compare(password, user.password, (err, ok) => {
      if (ok) {
        // 4) Éxito: aquí (en un proyecto real) emitirías un JWT
        return res.json({ message: 'Login exitoso' });
      }
      // 5) Falla
      return res.status(401).json({ message: 'Contraseña incorrecta' });
    });
  });
});

// Levantar servidor
app.listen(port, () => {
  console.log(`Servidor escuchando en el puerto ${port}`);
});
