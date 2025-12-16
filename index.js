const express = require('express');
const fs = require('fs');
const app = express();

app.use(express.json());

app.get('/', (req, res) => {
  res.sendFile(__dirname + '/index.html');
});

app.get('/canciones', (req, res) => {
  const canciones = JSON.parse(fs.readFileSync('repertorio.json', 'utf-8'));
  res.json(canciones);
});


app.post('/canciones', (req, res) => {
  const cancion = req.body;
  const canciones = JSON.parse(fs.readFileSync('repertorio.json', 'utf-8'));
  
  canciones.push(cancion);
  fs.writeFileSync('repertorio.json', JSON.stringify(canciones));

  res.send("cancion agregada");
});

app.put('/canciones/:id', (req, res) => {
  const { id } = req.params;
  const cancionEditada = req.body;

  const canciones = JSON.parse(fs.readFileSync('repertorio.json', 'utf-8'));

  const index = canciones.findIndex(c => c.id == id);
  canciones[index] = cancionEditada;

  fs.writeFileSync('repertorio.json', JSON.stringify(canciones));
  res.send("cancion editada");
});


app.delete('/canciones/:id', (req, res) => {
  const { id } = req.params;

  const canciones = JSON.parse(fs.readFileSync('repertorio.json', 'utf-8'));

  const index = canciones.findIndex(c => c.id == id);
  canciones.splice(index, 1);

  fs.writeFileSync('repertorio.json', JSON.stringify(canciones));
  res.send("cancion eliminada");
});

app.listen(3000, console.log("el servidor esta corriendo en el puerto 3000"));

