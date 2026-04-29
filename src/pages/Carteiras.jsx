import ProdutoCard from '../Components/ui/ProdutoCard';
import { carteiras } from '../data/produtos';

export default function Carteiras() {
  return (
    <div className="produtos-page page-shell">
      <div className="produtos-page-header">
        <span className="produtos-page-eyebrow">Sulavi Bags</span>
        <h1>Carteiras</h1>
        <p>Elegância compacta para o dia a dia — carteiras que unem estilo e praticidade.</p>
      </div>
      <div className="produtos-grid">
        {carteiras.map(p => <ProdutoCard key={p.id} produto={p} />)}
      </div>
    </div>
  );
}
