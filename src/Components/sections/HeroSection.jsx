import { useNavigate } from 'react-router-dom';
import '../../styles/HeroSection.css';
import heroImage from '../../assets/hero-bolsas.jpg';

export default function HeroSection() {
  const navigate = useNavigate();

  return (
    <section className="hero-section">
      <div className="hero-overlay" />
      <div className="hero-content">
        <span className="hero-eyebrow" style={{ color: 'black' }}>COLEÇÃO 2026</span>
        <h1>
          A Arte da Elegância <span className="hero-italic">Atemporal</span>
        </h1>
        <p>
          Descubra nossa coleção exclusiva de peças excepcionais, elaboradas com atenção impecável aos detalhes.
        </p>
        <div className="hero-actions">
          <button className="hero-btn hero-btn-primary" onClick={() => navigate('/colecoes')}>
            EXPLORE A COLEÇÃO
          </button>
          <button className="hero-btn hero-btn-outline" onClick={() => navigate('/quem-somos')}>
            QUEM SOMOS
          </button>
        </div>
        <div className="hero-stats">
          <div>
            <span className="stat-value">50+</span>
            <span className="stat-label">Peças Exclusivas</span>
          </div>
          <div>
            <span className="stat-value">Produtos</span>
            <span className="stat-label">Artesanais</span>
          </div>
          <div>
            <span className="stat-value">2025</span>
            <span className="stat-label">Recife - PE</span>
          </div>
        </div>
      </div>
      <img
        className="hero-bg"
        src={heroImage}
        alt="Boutique de luxo"
        draggable="false"
      />
    </section>
  );
}
