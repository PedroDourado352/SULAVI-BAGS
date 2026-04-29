import { Link } from 'react-router-dom';
import { bags, carteiras, acessorios } from '../data/produtos';
import ProdutoCard from '../Components/ui/ProdutoCard';

const colecoes = [
  { titulo: 'Bags', descricao: 'Silhuetas marcantes para todas as ocasiões.', href: '/bags', produtos: bags.slice(0, 3), cor: '#4a1f58' },
  { titulo: 'Carteiras', descricao: 'Elegância compacta para o dia a dia.', href: '/carteiras', produtos: carteiras.slice(0, 3), cor: '#a667b8' },
  { titulo: 'Acessórios', descricao: 'Os detalhes que completam o look.', href: '/acessorios', produtos: acessorios.slice(0, 3), cor: '#c893d9' },
];

export default function Colecoes() {
  return (
    <div className="produtos-page page-shell">
      <div className="produtos-page-header">
        <span className="produtos-page-eyebrow">Sulavi Bags</span>
        <h1>Coleções</h1>
        <p>Explore nossas categorias e encontre a peça perfeita para você.</p>
      </div>

      {colecoes.map(col => (
        <div key={col.titulo} className="colecao-bloco">
          <div className="colecao-bloco-header">
            <div>
              <h2 style={{ color: col.cor }}>{col.titulo}</h2>
              <p>{col.descricao}</p>
            </div>
            <Link to={col.href} className="ver-tudo-link">Ver tudo <i className="bi bi-arrow-right"></i></Link>
          </div>
          <div className="produtos-grid produtos-grid-3">
            {col.produtos.map(p => <ProdutoCard key={p.id} produto={p} />)}
          </div>
        </div>
      ))}
    </div>
  );
}
