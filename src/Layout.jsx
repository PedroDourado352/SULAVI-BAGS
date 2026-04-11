import React, { useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import "./styles/App.css";

export function Navbar() {
  const [searchOpen, setSearchOpen] = useState(false);
  const searchBoxRef = useRef(null);
  const location = useLocation();

  // Carrossel de mensagens
  const messages = [
    "ARTIGOS QUE INSPIRAM NOSSO DIA A DIA",
    "FRETE GRÁTIS NAS COMPRAS ACIMA DE R$199",
    "10% OFF NA PRIMEIRA COMPRA",
    "NOVIDADES TODA SEMANA!"
  ];
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [slide, setSlide] = useState(false);

  React.useEffect(() => {
    const interval = setInterval(() => {
      setSlide(true);
      setTimeout(() => {
        setCarouselIndex((prev) => (prev + 1) % messages.length);
        setSlide(false);
      }, 400); // tempo da animação
    }, 3000);
    return () => clearInterval(interval);
  }, [messages.length]);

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
    <>
      <div
        className="top-bar"
        style={{
          minHeight: 32,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontWeight: 500,
          overflow: 'hidden',
          position: 'relative',
        }}
      >
        <span
          style={{
            display: 'inline-block',
            whiteSpace: 'nowrap',
            position: 'absolute',
            left: slide ? '100%' : '50%',
            transform: slide ? 'translateX(-50%)' : 'translateX(-50%)',
            opacity: slide ? 0 : 1,
            transition: 'left 0.4s cubic-bezier(.4,0,.2,1), opacity 0.4s',
          }}
          key={carouselIndex}
        >
          {messages[carouselIndex]}
        </span>
      </div>
      <nav className="navbar navbar-expand-lg px-4 py-3 sticky-top">
        <div className="container-fluid page-shell">
          <Link className="navbar-brand" to="/">
           
          </Link>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarContent" aria-controls="navbarContent" aria-expanded="false" aria-label="Abrir menu">
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse justify-content-between" id="navbarContent">
            <ul className="navbar-nav mx-auto">
              <li className="nav-item"><Link className="nav-link" to="/colecoes">Coleções</Link></li>
              <li className="nav-item"><Link className="nav-link" to="/bags">Bags</Link></li>
              <li className="nav-item"><Link className="nav-link" to="/produtos">Produtos</Link></li>
              <li className="nav-item"><Link className="nav-link" to="/mais-vendidos">Mais Vendidos</Link></li>
              <li className="nav-item"><Link className="nav-link" to="/outlet">Outlet</Link></li>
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
                <Link className="icon-button" to="/login" aria-label="Conta">
                  <i className="bi bi-person" style={{ fontSize: "1.15rem" }}></i>
                </Link>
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
    </>
  );
}

export function Footer() {
  return (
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
  );
}
