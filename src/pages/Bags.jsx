import ProdutoCard from '../Components/ui/ProdutoCard';
import { bags } from '../data/produtos';

export default function Bags() {
  return (
    <div className="produtos-page page-shell">
      <div className="produtos-page-header">
        <span className="produtos-page-eyebrow">Sulavi Bags</span>
        <h1>Bags</h1>
        <p>Nossa coleção completa de bolsas — peças atemporais para cada ocasião.</p>
      </div>
      <div className="produtos-grid">
        {bags.map(p => <ProdutoCard key={p.id} produto={p} />)}
      </div>
    </div>
  );
}
