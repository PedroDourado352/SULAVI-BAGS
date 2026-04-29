import ProdutoCard from '../Components/ui/ProdutoCard';
import { acessorios } from '../data/produtos';

export default function Acessorios() {
  return (
    <div className="produtos-page page-shell">
      <div className="produtos-page-header">
        <span className="produtos-page-eyebrow">Sulavi Bags</span>
        <h1>Acessórios</h1>
        <p>Detalhes que completam o look — acessórios selecionados com exclusividade.</p>
      </div>
      <div className="produtos-grid">
        {acessorios.map(p => <ProdutoCard key={p.id} produto={p} />)}
      </div>
    </div>
  );
}
