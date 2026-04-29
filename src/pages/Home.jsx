import { Link } from 'react-router-dom';
import HeroSection from '../Components/sections/HeroSection';
import LancamentosSection from '../Components/sections/LancamentosSection';
import { destaques, fmt } from '../data/produtos';
import { useCart } from '../context/CartContext';

const brandValues = [
  { icone: 'bi-gem', titulo: 'Matérias Nobres', descricao: 'Seleção de acabamentos, ferragens e texturas para uma presença silenciosamente luxuosa.' },
  { icone: 'bi-stars', titulo: 'Ritmo de Atelier', descricao: 'Coleções pequenas, lançadas com intenção, para preservar raridade e consistência estética.' },
  { icone: 'bi-heart', titulo: 'Experiência Reservada', descricao: 'Atendimento próximo e acesso prioritário para quem faz parte do círculo Sulavi.' },
];

function Home() {
  const { addItem } = useCart();

  return (
    <div>
      <HeroSection />

      {/* Destaques */}
      <section className="home-section page-shell">
        <div className="home-section-header">
          <div>
            <span className="produtos-page-eyebrow">Coleção 2026</span>
            <h2>Peças em Destaque</h2>
          </div>
          <Link to="/produtos" className="ver-tudo-link">Ver tudo <i className="bi bi-arrow-right"></i></Link>
        </div>
        <div className="produtos-grid produtos-grid-3">
          {destaques.map(p => (
            <div key={p.id} className="produto-card">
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
      </section>

      {/* Lançamentos */}
      <section className="home-section">
        <div className="home-section-header page-shell">
          <div>
            <span className="produtos-page-eyebrow">Novidades</span>
            <h2>Lançamentos</h2>
          </div>
        </div>
        <LancamentosSection />
      </section>

      {/* Valores da Marca */}
      <section className="home-section home-valores page-shell">
        <div className="home-section-header">
          <div>
            <span className="produtos-page-eyebrow">Por que Sulavi</span>
            <h2>Nossa Essência</h2>
          </div>
        </div>
        <div className="valores-grid">
          {brandValues.map(v => (
            <div key={v.titulo} className="valor-card">
              <i className={`bi ${v.icone} valor-icone`}></i>
              <h3>{v.titulo}</h3>
              <p>{v.descricao}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;
