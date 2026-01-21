const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

app.use(express.static('public'));

const contador = {};

app.post('/contar', (req, res) => {
  const { valor } = req.body;

  if (!valor) {
    return res.status(400).json({ erro: 'Valor não informado' });
  }

  if (!contador[valor]) {
    contador[valor] = 0;
  }

  contador[valor]++;

  res.json(contador);
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
