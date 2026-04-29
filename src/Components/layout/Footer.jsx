import { useState } from 'react';
import { Link } from 'react-router-dom';

export function Footer() {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterOk, setNewsletterOk] = useState(false);

  const handleNewsletter = (e) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setNewsletterOk(true);
    setNewsletterEmail('');
    setTimeout(() => setNewsletterOk(false), 4000);
  };

  return (
    <footer className="footer-modern">
      <div className="container page-shell py-5">
        <div className="row g-4">
          <div className="col-lg-4">
            <h5 className="fw-bold mb-3">Fique por dentro das novidades exclusivas</h5>
            <p className="text-muted mb-0">
              Lançamentos, ofertas e conteúdos especiais direto no seu e-mail.
            </p>

            {newsletterOk ? (
              <div className="newsletter-success mt-4">
                <i className="bi bi-check-circle"></i> Inscrição realizada com sucesso!
              </div>
            ) : (
              <form className="newsletter-box d-flex mt-4" onSubmit={handleNewsletter}>
                <input
                  type="email"
                  placeholder="Digite seu e-mail"
                  aria-label="E-mail para newsletter"
                  value={newsletterEmail}
                  onChange={e => setNewsletterEmail(e.target.value)}
                  required
                />
                <button type="submit" aria-label="Inscrever na newsletter">
                  <i className="bi bi-arrow-right"></i>
                </button>
              </form>
            )}

            <div className="social-icons mt-4">
              <div className="d-flex">
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-button"
                  aria-label="Facebook"
                >
                  <i className="bi bi-facebook"></i>
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-button"
                  aria-label="Instagram"
                >
                  <i className="bi bi-instagram"></i>
                </a>
              </div>
            </div>
          </div>

          <div className="col-6 col-lg-2">
            <h6 className="fw-bold mb-3">Institucional</h6>
            <ul>
              <li><Link to="/quem-somos">Quem Somos</Link></li>
              <li><Link to="/colecoes">Coleções</Link></li>
              <li><Link to="/outlet">Outlet</Link></li>
            </ul>
          </div>

          <div className="col-6 col-lg-3">
            <h6 className="fw-bold mb-3">Ajuda</h6>
            <ul>
              <li><a href="#">Atendimento</a></li>
              <li><a href="#">Trocas e Devoluções</a></li>
              <li><a href="#">Código de Defesa do Consumidor</a></li>
            </ul>
          </div>

          <div className="col-lg-3">
            <h6 className="fw-bold mb-3">Formas de Pagamento</h6>
            <div className="payments">
              <span className="payment-badge"><i className="bi bi-qr-code"></i> Pix</span>
              <span className="payment-badge"><i className="bi bi-credit-card"></i> Visa</span>
              <span className="payment-badge"><i className="bi bi-credit-card-2-front"></i> Master</span>
              <span className="payment-badge"><i className="bi bi-bank"></i> Boleto</span>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom text-center py-3">
        <small>© 2026 Sulavi — Todos os direitos reservados</small>
      </div>
    </footer>
  );
}
