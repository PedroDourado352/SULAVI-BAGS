import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { api } from '../services/api';
import ProdutoCard from '../Components/ui/ProdutoCard';

const categorias = [
  { key: 'todos', label: 'Todos' },
  { key: 'bags', label: 'Bags' },
  { key: 'carteiras', label: 'Carteiras' },
  { key: 'acessorios', label: 'Acessórios' },
];

export default function Produtos() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const [filtro, setFiltro] = useState('todos');
  const [produtos, setProdutos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [erro, setErro] = useState('');

  useEffect(() => {
    setLoading(true);
    setErro('');
    const params = new URLSearchParams({ outlet: 'false' });
    if (filtro !== 'todos') params.set('categoria', filtro);
    if (query) params.set('q', query);

    api.get(`/produtos?${params}`)
      .then(data => { setProdutos(data); setLoading(false); })
      .catch(() => { setErro('Não foi possível carregar os produtos.'); setLoading(false); });
  }, [filtro, query]);

  return (
    <div className="produtos-page page-shell">
      <div className="produtos-page-header">
        <span className="produtos-page-eyebrow">Sulavi Bags</span>
        <h1>Produtos</h1>
        <p>
          {query
            ? `Resultados para "${query}" — ${produtos.length} item(s) encontrado(s)`
            : 'Toda a nossa coleção em um só lugar.'}
        </p>
      </div>

      <div className="categoria-tabs">
        {categorias.map(c => (
          <button
            key={c.key}
            className={`categoria-tab${filtro === c.key ? ' active' : ''}`}
            onClick={() => setFiltro(c.key)}
          >
            {c.label}
          </button>
        ))}
      </div>

      {loading && (
        <div className="produtos-empty">
          <div className="spinner-border text-secondary" role="status" style={{ width: '2rem', height: '2rem' }} />
          <p>Carregando produtos...</p>
        </div>
      )}

      {erro && (
        <div className="alert alert-danger">{erro}</div>
      )}

      {!loading && !erro && produtos.length === 0 && (
        <div className="produtos-empty">
          <i className="bi bi-search" style={{ fontSize: '2.5rem', color: '#ddd' }}></i>
          <p>Nenhum produto encontrado.</p>
        </div>
      )}

      {!loading && !erro && produtos.length > 0 && (
        <div className="produtos-grid">
          {produtos.map(p => <ProdutoCard key={p.id} produto={p} />)}
        </div>
      )}
    </div>
  );
}
