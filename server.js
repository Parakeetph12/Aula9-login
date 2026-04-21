const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
app.use(bodyParser.json());
app.use(cors());

// "Banco de dados" simulado
const users = [
  { id: 1, username: 'aluno1', password: 'senha123' },
  { id: 2, username: 'aluno2', password: 'senha456' }
];

// Endpoint de login
app.post('/login', (req, res) => {
  const { username, password } = req.body;

  // Validação básica + segurança
  if (
    !username ||
    !password ||
    username.includes(';') ||
    password.includes(';')
  ) {
    return res.status(400).json({ error: 'Entrada inválida detectada' });
  }

  const user = users.find(
    u => u.username === username && u.password === password
  );

  if (user) {
    return res.status(200).json({
      message: 'Login bem-sucedido',
      user: { id: user.id, username: user.username }
    });
  }

  return res.status(401).json({ error: 'Credenciais inválidas' });
});

app.listen(3000, () => {
  console.log('Servidor rodando em http://localhost:3000');
});