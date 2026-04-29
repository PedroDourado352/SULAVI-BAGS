import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="not-found-page">
      <div className="not-found-content">
        <span className="not-found-code">404</span>
        <h1>Página não encontrada</h1>
        <p>A página que você está procurando não existe ou foi movida.</p>
        <Link to="/" className="not-found-btn">
          <i className="bi bi-arrow-left"></i> Voltar para a Home
        </Link>
      </div>
    </div>
  );
}
