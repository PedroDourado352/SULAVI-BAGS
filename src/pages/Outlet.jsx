import ProdutoCard from '../Components/ui/ProdutoCard';
import { outlet } from '../data/produtos';

export default function Outlet() {
  return (
    <div className="produtos-page page-shell">
      <div className="produtos-page-header">
        <span className="produtos-page-eyebrow">Sulavi Bags — Ofertas</span>
        <h1>Outlet</h1>
        <p>Peças selecionadas com descontos exclusivos. Aproveite enquanto durar o estoque.</p>
      </div>
      <div className="produtos-grid">
        {outlet.map(p => <ProdutoCard key={p.id} produto={p} />)}
      </div>
    </div>
  );
}
