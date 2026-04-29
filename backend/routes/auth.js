const router = require('express').Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const fs = require('fs');
const path = require('path');

const USERS_FILE = path.join(__dirname, '../data/users.json');

const getUsers = () => {
  try {
    return JSON.parse(fs.readFileSync(USERS_FILE, 'utf8'));
  } catch {
    return [];
  }
};

const saveUsers = (users) => {
  fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));
};

const makeToken = (user) =>
  jwt.sign(
    { id: user.id, email: user.email, nome: user.nome },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );

// POST /auth/register
router.post('/register', async (req, res) => {
  const { nome, email, password } = req.body;

  if (!nome || !email || !password) {
    return res.status(400).json({ error: 'Todos os campos são obrigatórios.' });
  }
  if (password.length < 6) {
    return res.status(400).json({ error: 'A senha deve ter pelo menos 6 caracteres.' });
  }

  const users = getUsers();
  if (users.find(u => u.email === email)) {
    return res.status(409).json({ error: 'Este e-mail já está cadastrado.' });
  }

  const hash = await bcrypt.hash(password, 10);
  const user = { id: Date.now(), nome, email, password: hash, criadoEm: new Date().toISOString() };
  users.push(user);
  saveUsers(users);

  const token = makeToken(user);
  res.status(201).json({ token, user: { id: user.id, nome: user.nome, email: user.email } });
});

// POST /auth/login
router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: 'E-mail e senha são obrigatórios.' });
  }

  const users = getUsers();
  const user = users.find(u => u.email === email);
  if (!user) {
    return res.status(401).json({ error: 'E-mail ou senha inválidos.' });
  }

  const ok = await bcrypt.compare(password, user.password);
  if (!ok) {
    return res.status(401).json({ error: 'E-mail ou senha inválidos.' });
  }

  const token = makeToken(user);
  res.json({ token, user: { id: user.id, nome: user.nome, email: user.email } });
});

// GET /auth/me  (rota protegida — exemplo de uso do middleware)
const authMiddleware = require('../middleware/authMiddleware');

router.get('/me', authMiddleware, (req, res) => {
  res.json({ user: req.user });
});

module.exports = router;
