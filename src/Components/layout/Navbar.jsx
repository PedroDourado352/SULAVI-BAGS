import React, { useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../../styles/App.css';
import logo from '../../assets/sulavi-logo.png';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';

export function Navbar() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const searchBoxRef = useRef(null);
  const { totalItems, setCartOpen } = useCart();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const messages = [
    'ARTIGOS QUE INSPIRAM NOSSO DIA A DIA',
    'FRETE GRÁTIS NAS COMPRAS ACIMA DE R$199',
    '10% OFF NA PRIMEIRA COMPRA',
    'NOVIDADES TODA SEMANA!'
  ];
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [slide, setSlide] = useState(false);

  React.useEffect(() => {
    const interval = setInterval(() => {
      setSlide(true);
      setTimeout(() => {
        setCarouselIndex(prev => (prev + 1) % messages.length);
        setSlide(false);
      }, 400);
    }, 3000);
    return () => clearInterval(interval);
  }, [messages.length]);

  const handleSearchToggle = () => {
    setSearchOpen(open => {
      if (!open && searchBoxRef.current) {
        setTimeout(() => searchBoxRef.current.focus(), 0);
      }
      return !open;
    });
  };

  const handleSearchKeyDown = (e) => {
    if (e.key === 'Enter' && searchQuery.trim()) {
      setSearchOpen(false);
      navigate(`/produtos?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
    }
    if (e.key === 'Escape') {
      setSearchOpen(false);
      setSearchQuery('');
    }
  };

  const handleSearchBlur = () => {
    setTimeout(() => setSearchOpen(false), 150);
  };

  return (
    <>
      <div
        className="top-bar"
        style={{ minHeight: 32, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 500, overflow: 'hidden', position: 'relative' }}
      >
        <span
          key={carouselIndex}
          style={{
            display: 'inline-block',
            whiteSpace: 'nowrap',
            position: 'absolute',
            left: slide ? '100%' : '50%',
            transform: slide ? 'translateX(-50%)' : 'translateX(-50%)',
            opacity: slide ? 0 : 1,
            transition: 'left 0.4s cubic-bezier(.4,0,.2,1), opacity 0.4s',
          }}
        >
          {messages[carouselIndex]}
        </span>
      </div>

      <nav className="navbar navbar-expand-lg px-4 py-3 sticky-top">
        <div className="container-fluid page-shell">
          <Link className="navbar-brand d-flex align-items-center" to="/">
            <img src={logo} alt="Sulavi Bags Logo" style={{ height: 40, width: 'auto', objectFit: 'contain' }} />
          </Link>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarContent" aria-controls="navbarContent" aria-expanded="false" aria-label="Abrir menu">
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse justify-content-between" id="navbarContent">
            <ul className="navbar-nav mx-auto">
              <li className="nav-item"><Link className="nav-link" to="/colecoes">Coleções</Link></li>
              <li className="nav-item"><Link className="nav-link" to="/bags">Bags</Link></li>
              <li className="nav-item"><Link className="nav-link" to="/carteiras">Carteiras</Link></li>
              <li className="nav-item"><Link className="nav-link" to="/acessorios">Acessórios</Link></li>
              <li className="nav-item"><Link className="nav-link" to="/mais-vendidos">Mais Vendidos</Link></li>
            </ul>

            <div className="d-flex align-items-center gap-2">
              <div className="search-container me-1 position-relative">
                <button id="search-toggle" className="btn p-0 icon-button" type="button" aria-label="Abrir busca" onClick={handleSearchToggle}>
                  <i className="bi bi-search" style={{ fontSize: '1.15rem' }}></i>
                </button>
                <input
                  id="search-box"
                  type="text"
                  className="search-box form-control"
                  placeholder="Buscar produtos..."
                  autoComplete="off"
                  ref={searchBoxRef}
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  onKeyDown={handleSearchKeyDown}
                  onBlur={handleSearchBlur}
                  style={{ display: searchOpen ? 'block' : 'none' }}
                />
              </div>

              <div className="icons d-flex align-items-center">
                {user ? (
                  <div className="navbar-user-menu">
                    <Link className="icon-button" to="/" aria-label="Conta" title={`Olá, ${user.nome}`}>
                      <i className="bi bi-person-check" style={{ fontSize: '1.15rem' }}></i>
                    </Link>
                    <button className="icon-button" type="button" aria-label="Sair" title="Sair" onClick={logout}>
                      <i className="bi bi-box-arrow-right" style={{ fontSize: '1.15rem' }}></i>
                    </button>
                  </div>
                ) : (
                  <Link className="icon-button" to="/login" aria-label="Entrar">
                    <i className="bi bi-person" style={{ fontSize: '1.15rem' }}></i>
                  </Link>
                )}
                <button className="icon-button position-relative" type="button" aria-label="Carrinho" onClick={() => setCartOpen(true)}>
                  <i className="bi bi-bag" style={{ fontSize: '1.15rem' }}></i>
                  {totalItems > 0 && (
                    <span className="badge-cart-count">{totalItems > 9 ? '9+' : totalItems}</span>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}
