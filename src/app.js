const express = require('express');
const app = express();

app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.sendStatus(200);
  next();
});

app.use(express.json());

app.use(express.static('public'));

// Rotas
const usersRoutes = require('./routes/users');
app.use('/users', usersRoutes);

// Rota de verificação
app.get('/', (req, res) => {
  res.json({ message: 'API Connect funcionando!' });
});

module.exports = app;
