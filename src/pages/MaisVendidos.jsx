import ProdutoCard from '../Components/ui/ProdutoCard';
import { maisVendidos } from '../data/produtos';

export default function MaisVendidos() {
  return (
    <div className="produtos-page page-shell">
      <div className="produtos-page-header">
        <span className="produtos-page-eyebrow">Sulavi Bags</span>
        <h1>Mais Vendidos</h1>
        <p>As peças favoritas das nossas clientes — aprovadas por quem entende de estilo.</p>
      </div>
      <div className="produtos-grid">
        {maisVendidos.map(p => <ProdutoCard key={p.id} produto={p} />)}
      </div>
    </div>
  );
}
