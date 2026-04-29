import { useState } from 'react';
import { catalogo, fmt } from '../../data/produtos';
import { useCart } from '../../context/CartContext';

const lancamentos = catalogo.filter(p => !p.outlet).slice(0, 8);

export default function LancamentosSection() {
  const [start, setStart] = useState(0);
  const { addItem } = useCart();
  const visible = 4;

  const prev = () => setStart(s => Math.max(0, s - 1));
  const next = () => setStart(s => Math.min(lancamentos.length - visible, s + 1));

  return (
    <section className="lancamentos-section">
      <div className="lancamentos-carousel">
        <button className="carousel-btn" onClick={prev} disabled={start === 0} aria-label="Anterior">&lt;</button>
        <div className="lancamentos-list">
          {lancamentos.slice(start, start + visible).map(p => (
            <div className="produto-card" key={p.id}>
              <div className="produto-img-wrap">
                <div className="produto-img-placeholder" style={{ '--ph-color': p.cor }}>
                  <i className="bi bi-bag"></i>
                </div>
                {p.tag && <span className="produto-tag">{p.tag}</span>}
              </div>
              <div className="produto-info">
                <div className="produto-nome">{p.nome}</div>
                <div className="produto-preco">{fmt(p.preco)}</div>
                <div className="produto-parcela">ou 10x de {fmt(p.precoParcela)}</div>
                <button className="produto-add-btn" onClick={() => addItem(p)}>
                  <i className="bi bi-bag-plus"></i> Adicionar
                </button>
              </div>
            </div>
          ))}
        </div>
        <button className="carousel-btn" onClick={next} disabled={start >= lancamentos.length - visible} aria-label="Próximo">&gt;</button>
      </div>
    </section>
  );
}
