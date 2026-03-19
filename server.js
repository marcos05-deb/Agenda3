const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const cors = require('cors');

const app = express();
const db = new sqlite3.Database('./agenda.db');

app.use(cors());
app.use(express.json());

const authenticate = async (req, res, next) => {
  const token = req.header('Authorization');
  if (!token) return res.status(401).send('Acceso denegado. No hay token proporcionado.');
  try {
    const decoded = jwt.verify(token, 'secretkey');
    req.user = decoded;
    next();
  } catch (ex) {
    return res.status(400).send('Token de autenticación inválido.');
  }
};

app.post('/api/registro', async (req, res) => {
  const { nombre, email, password } = req.body;
  const hashedPassword = await bcrypt.hash(password, 10);
  db.run(`INSERT INTO usuarios (nombre, email, password_hash) VALUES (?, ?, ?)`, [nombre, email, hashedPassword], function(err) {
    if (err) {
      return res.status(400).send('Error al registrar usuario.');
    }
    res.send('Usuario registrado correctamente.');
  });
});

app.post('/api/login', async (req, res) => {
  const { email, password } = req.body;
  db.get(`SELECT * FROM usuarios WHERE email = ?`, [email], (err, row) => {
    if (err || !row) {
      return res.status(400).send('Usuario o contraseña incorrectos.');
    }
    const isValidPassword = await bcrypt.compare(password, row.password_hash);
    if (!isValidPassword) {
      return res.status(400).send('Usuario o contraseña incorrectos.');
    }
    const token = jwt.sign({ userId: row.id }, 'secretkey');
    res.send(token);
  });
});

app.get('/api/anotaciones', authenticate, (req, res) => {
  db.all(`SELECT * FROM anotaciones WHERE usuario_id = ?`, [req.user.userId], (err, rows) => {
    if (err) {
      return res.status(400).send('Error al obtener anotaciones.');
    }
    res.send(rows);
  });
});

app.post('/api/anotaciones', authenticate, (req, res) => {
  const { titulo, contenido } = req.body;
  db.run(`INSERT INTO anotaciones (usuario_id, titulo, contenido, fecha_creacion, fecha_actualizacion) VALUES (?, ?, ?, datetime('now'), datetime('now'))`, [req.user.userId, titulo, contenido], function(err) {
    if (err) {
      return res.status(400).send('Error al crear anotación.');
    }
    res.send('Anotación creada correctamente.');
  });
});

app.put('/api/anotaciones/:id', authenticate, (req, res) => {
  const id = req.params.id;
  const { titulo, contenido } = req.body;
  db.run(`UPDATE anotaciones SET titulo = ?, contenido = ?, fecha_actualizacion = datetime('now') WHERE id = ? AND usuario_id = ?`, [titulo, contenido, id, req.user.userId], function(err) {
    if (err) {
      return res.status(400).send('Error al actualizar anotación.');
    }
    res.send('Anotación actualizada correctamente.');
  });
});

app.delete('/api/anotaciones/:id', authenticate, (req, res) => {
  const id = req.params.id;
  db.run(`DELETE FROM anotaciones WHERE id = ? AND usuario_id = ?`, [id, req.user.userId], function(err) {
    if (err) {
      return res.status(400).send('Error al eliminar anotación.');
    }
    res.send('Anotación eliminada correctamente.');
  });
});

const port = 3005;
app.listen(port, () => console.log(`Servidor escuchando en el puerto ${port}`));
