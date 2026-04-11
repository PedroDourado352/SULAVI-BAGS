import React, { useRef, useState } from "react";
import "./App.css"; // ajuste se necessário

function Home() {
  const [searchOpen, setSearchOpen] = useState(false);
  const searchBoxRef = useRef(null);

  const handleSearchToggle = () => {
    setSearchOpen((open) => {
      if (!open && searchBoxRef.current) {
        setTimeout(() => searchBoxRef.current.focus(), 0);
      }
      return !open;
    });
  };

  const handleSearchBlur = () => {
    setSearchOpen(false);
  };

  return (
    <div>
      <div className="top-bar">
        ARTIGOS QUE INSPIRAM NOSSO DIA A DIA
      </div>

      <main>
        <nav className="navbar navbar-expand-lg px-4 py-3 sticky-top">
          <div className="container-fluid page-shell">
            <a className="navbar-brand" href="/">
              {/* Ajuste o caminho da logo conforme necessário */}
              <img src="/assets/sulavi-logo.png" alt="Sulavi" style={{ height: 64, maxHeight: "none", marginTop: -12, marginBottom: -12 }} />
            </a>
            <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarContent" aria-controls="navbarContent" aria-expanded="false" aria-label="Abrir menu">
              <span className="navbar-toggler-icon"></span>
            </button>

            <div className="collapse navbar-collapse justify-content-between" id="navbarContent">
              <ul className="navbar-nav mx-auto">
                <li className="nav-item"><a className="nav-link" href="/colecoes">Coleções</a></li>
                <li className="nav-item"><a className="nav-link" href="/bags">Bags</a></li>
                <li className="nav-item"><a className="nav-link" href="/produtos">Produtos</a></li>
                <li className="nav-item"><a className="nav-link" href="/mais-vendidos">Mais Vendidos</a></li>
                <li className="nav-item"><a className="nav-link" href="/outlet">Outlet</a></li>
              </ul>

              <div className="d-flex align-items-center gap-2">
                <div className="search-container me-1 position-relative">
                  <button id="search-toggle" className="btn p-0 icon-button" type="button" aria-label="Abrir busca" onClick={handleSearchToggle}>
                    <i className="bi bi-search" style={{ fontSize: "1.15rem" }}></i>
                  </button>
                  <input
                    id="search-box"
                    type="text"
                    className="search-box form-control"
                    placeholder="Procurar no site..."
                    autoComplete="off"
                    ref={searchBoxRef}
                    style={{ display: searchOpen ? "block" : "none" }}
                    onBlur={handleSearchBlur}
                  />
                </div>

                <div className="icons d-flex align-items-center">
                  <a className="icon-button" href="/login" aria-label="Conta">
                    <i className="bi bi-person" style={{ fontSize: "1.15rem" }}></i>
                  </a>
                  <button className="icon-button" type="button" aria-label="Favoritos">
                    <i className="bi bi-heart" style={{ fontSize: "1.15rem" }}></i>
                  </button>
                  <button className="icon-button position-relative" type="button" aria-label="Carrinho">
                    <i className="bi bi-bag" style={{ fontSize: "1.15rem" }}></i>
                    <span className="badge-cart position-absolute top-0 start-100 translate-middle"></span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </nav>

        {/* Aqui você pode renderizar o conteúdo principal da página */}
        {/* Exemplo: <Outlet /> se usar React Router */}
      </main>

      <footer className="footer-modern">
        <div className="container page-shell py-5">
          <div className="row g-4">
            <div className="col-lg-4">
              <h5 className="fw-bold mb-3">Receba novidades exclusivas</h5>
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
                <li><a href="#">Nossas Lojas</a></li>
                <li><a href="#">Trabalhe Conosco</a></li>
              </ul>
            </div>

            <div className="col-6 col-lg-3">
              <h6 className="fw-bold mb-3">Ajuda</h6>
              <ul>
                <li><a href="#">Central de Atendimento</a></li>
                <li><a href="#">Trocas e Devoluções</a></li>
                <li><a href="#">Privacidade</a></li>
                <li><a href="#">Termos de Uso</a></li>
              </ul>
            </div>

            <div className="col-lg-3">
              <h6 className="fw-bold mb-3">Pagamentos</h6>
              <div className="payments">
                <img src="/assets/pagamentos/pix.png" alt="Pix" />
                <img src="/assets/pagamentos/visa.jpg" alt="Visa" />
                <img src="/assets/pagamentos/mastercard.png" alt="Mastercard" />
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom text-center py-3">
          <small>© 2026 Sulavi — Todos os direitos reservados</small>
        </div>
      </footer>
    </div>
  );
}

export default Home;
