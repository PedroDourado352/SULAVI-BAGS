import { useCart } from '../../context/CartContext';
import { fmt } from '../../data/produtos';

export default function ProdutoCard({ produto }) {
  const { addItem } = useCart();

  const desconto = produto.precoOriginal
    ? Math.round((1 - produto.preco / produto.precoOriginal) * 100)
    : null;

  return (
    <div className="produto-card">
      <div className="produto-img-wrap">
        <div
          className="produto-img-placeholder"
          style={{ '--ph-color': produto.cor || '#c893d9' }}
        >
          <i className="bi bi-bag"></i>
        </div>
        {produto.tag && <span className="produto-tag">{produto.tag}</span>}
        {desconto && <span className="produto-badge-desconto">-{desconto}%</span>}
      </div>
      <div className="produto-info">
        <div className="produto-nome">{produto.nome}</div>
        {produto.precoOriginal && (
          <div className="produto-preco-original">{fmt(produto.precoOriginal)}</div>
        )}
        <div className="produto-preco">{fmt(produto.preco)}</div>
        <div className="produto-parcela">ou 10x de {fmt(produto.precoParcela)}</div>
        <button className="produto-add-btn" onClick={() => addItem(produto)}>
          <i className="bi bi-bag-plus"></i> Adicionar
        </button>
      </div>
    </div>
  );
}
