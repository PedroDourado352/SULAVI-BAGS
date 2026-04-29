require('dotenv').config();
const express = require('express');
const cors = require('cors');

const authRoutes = require('./routes/auth');
const produtosRoutes = require('./routes/produtos');

const app = express();
const PORT = process.env.PORT || 3001;

// Permite chamadas do frontend React (porta 5173)
app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json());

// Rotas
app.use('/auth', authRoutes);
app.use('/produtos', produtosRoutes);

// Health check
app.get('/', (req, res) => res.json({ status: 'Sulavi API rodando!' }));

app.listen(PORT, () => {
  console.log(`\n🚀 Servidor rodando em http://localhost:${PORT}\n`);
});
