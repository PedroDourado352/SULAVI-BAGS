const router = require('express').Router();
const { catalogo } = require('../data/produtos');

// GET /produtos?categoria=bags&q=velvet&outlet=false
router.get('/', (req, res) => {
  const { categoria, q, outlet, destaque, maisVendido } = req.query;
  let lista = [...catalogo];

  if (outlet === 'true')       lista = lista.filter(p => p.outlet);
  else if (outlet === 'false') lista = lista.filter(p => !p.outlet);

  if (destaque === 'true')     lista = lista.filter(p => p.destaque);
  if (maisVendido === 'true')  lista = lista.filter(p => p.maisVendido);

  if (categoria && categoria !== 'todos') {
    lista = lista.filter(p => p.categoria === categoria);
  }

  if (q) {
    const query = q.toLowerCase();
    lista = lista.filter(p => p.nome.toLowerCase().includes(query));
  }

  res.json(lista);
});

// GET /produtos/:id
router.get('/:id', (req, res) => {
  const produto = catalogo.find(p => p.id === Number(req.params.id));
  if (!produto) return res.status(404).json({ error: 'Produto não encontrado.' });
  res.json(produto);
});

module.exports = router;
