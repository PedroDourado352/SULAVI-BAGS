import React from "react";

export function Footer() {
  return (
    <footer className="footer-modern">
      <div className="container page-shell py-5">
        <div className="row g-4">
          <div className="col-lg-4">
            <h5 className="fw-bold mb-3">Fique por dentro das novidades exclusivas</h5>
            <p className="text-muted mb-0">
              Lançamentos, ofertas e conteúdos especiais direto no seu e-mail.
            </p>

            <div className="newsletter-box d-flex mt-4">
              <input type="email" placeholder="Digite seu e-mail" />
              <button type="button" aria-label="Enviar e-mail"><i className="bi bi-arrow-right"></i></button>
            </div>

            <div className="social-icons mt-4">
              <div className="d-flex">
                <button className="social-button" type="button" aria-label="Facebook">
                  <i className="bi bi-facebook"></i>
                </button>
                <button className="social-button" type="button" aria-label="Instagram">
                  <i className="bi bi-instagram"></i>
                </button>
              </div>
            </div>
          </div>

          <div className="col-6 col-lg-2">
            <h6 className="fw-bold mb-3">Institucional</h6>
            <ul>
              <li><a href="#">Quem Somos</a></li>
            </ul>
          </div>

          <div className="col-6 col-lg-3">
            <h6 className="fw-bold mb-3">Ajuda</h6>
            <ul>
              <li><a href="#">Atendimento</a></li>
              <li><a href="#">Trocas e Devoluções</a></li>
              <li><a href="#">Codigo de defesa do consumidor</a></li>
              <li><a href="#">Política de Privacidade</a></li>
            </ul>
          </div>

          <div className="col-lg-3">
            <h6 className="fw-bold mb-3">Pagamentos</h6>
            <div className="payments">
              <img src="/assets/pagamentos/pix.png" alt="Pix" />
              <img src="/assets/pagamentos/visa.png" alt="Visa" />
              <img src="/assets/pagamentos/mastercard.png" alt="Mastercard" />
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
