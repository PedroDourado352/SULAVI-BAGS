import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Cadastro() {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (password !== confirmPassword) {
      setError('As senhas não coincidem.');
      return;
    }
    setLoading(true);
    const result = await register(nome, email, password);
    setLoading(false);
    if (result.ok) {
      navigate('/');
    } else {
      setError(result.error || 'Erro ao criar conta.');
    }
  };

  return (
    <section className="login-page">
      <div className="login-page__top"></div>
      <div className="login-page__content page-shell">
        <div className="login-card-wrap">
          <div className="login-card__signup-callout">
            <span>Já possui uma conta?</span>{' '}
            <Link to="/login">Entrar</Link>
          </div>

          <form className="login-card" onSubmit={handleSubmit} autoComplete="off">
            <div className="login-card__header">
              <span className="login-card__eyebrow">Sulavi Bags</span>
              <h1>Cadastre-se</h1>
              <p>Crie sua conta e aproveite todos os benefícios</p>
              <button type="button" className="login-social-button" aria-label="Cadastrar com Google">
                <i className="bi bi-google"></i>
              </button>
            </div>

            <div className="login-card__body">
              <div className="login-field">
                <label htmlFor="nome">Nome completo</label>
                <input
                  type="text"
                  className="form-control"
                  id="nome"
                  placeholder="Seu nome completo"
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                  required
                  autoFocus
                />
              </div>

              <div className="login-field">
                <label htmlFor="email">E-mail</label>
                <input
                  type="email"
                  className="form-control"
                  id="email"
                  placeholder="E-mail"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="login-field">
                <label htmlFor="password">Senha</label>
                <div className="login-password-group">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    className="form-control"
                    id="password"
                    placeholder="Crie uma senha (mín. 6 caracteres)"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    minLength={6}
                  />
                  <button
                    type="button"
                    className="login-password-toggle"
                    tabIndex={-1}
                    onClick={() => setShowPassword(v => !v)}
                    aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
                  >
                    <i className={`bi ${showPassword ? 'bi-eye-slash' : 'bi-eye'}`}></i>
                  </button>
                </div>
              </div>

              <div className="login-field">
                <label htmlFor="confirmPassword">Confirmar senha</label>
                <input
                  type={showPassword ? 'text' : 'password'}
                  className="form-control"
                  id="confirmPassword"
                  placeholder="Repita sua senha"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  minLength={6}
                />
              </div>

              {error && <div className="alert alert-danger py-2 mb-3">{error}</div>}

              <button type="submit" className="login-submit-button" disabled={loading}>
                <span>{loading ? 'Cadastrando...' : 'Cadastrar'}</span>
                <i className="bi bi-arrow-right"></i>
              </button>

              <div className="login-card__register">
                <span>Já tem cadastro?</span>{' '}
                <Link to="/login">Entrar</Link>
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
