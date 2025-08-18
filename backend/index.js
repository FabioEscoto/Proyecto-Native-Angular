const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3000;

app.use(cors());

// Datos simulados
const libros = [
  { id: 1, titulo: 'Cien años de soledad' },
  { id: 2, titulo: 'El señor de los anillos' },
  { id: 3, titulo: 'Don Quijote de la Mancha' },
  { id: 4, titulo: 'Clean Code' },
];

// Ruta con filtrado
app.get('/api/libros', (req, res) => {
  const filtro = req.query.q;
  if (filtro) {
    const resultados = libros.filter(l =>
      l.titulo.toLowerCase().includes(filtro.toLowerCase())
    );
    res.json(resultados);
  } else {
    res.json(libros);
  }
});

app.listen(PORT, () => {
  console.log(`Servidor Express corriendo en http://localhost:${PORT}`);
});
