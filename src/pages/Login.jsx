import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    const result = await login(email, password);
    setLoading(false);
    if (result.ok) {
      navigate('/');
    } else {
      setError(result.error || 'Erro ao fazer login.');
    }
  };

  return (
    <section className="login-page">
      <div className="login-page__top"></div>
      <div className="login-page__content page-shell">
        <div className="login-card-wrap">
          <div className="login-card__signup-callout">
            <span>Não possui uma conta?</span>{' '}
            <Link to="/cadastro">Cadastre-se</Link>
          </div>

          <form className="login-card" onSubmit={handleSubmit} autoComplete="off">
            <div className="login-card__header">
              <span className="login-card__eyebrow">Sulavi Bags</span>
              <h1>Identifique-se</h1>
              <p>ou acesse com o login social</p>
              <button type="button" className="login-social-button" aria-label="Entrar com Google">
                <i className="bi bi-google"></i>
              </button>
            </div>

            <div className="login-card__body">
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
                  autoFocus
                />
              </div>

              <div className="login-field">
                <label htmlFor="password">Senha</label>
                <div className="login-password-group">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    className="form-control"
                    id="password"
                    placeholder="Informe a sua senha"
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

              <div className="login-card__actions">
                <a href="#">Esqueceu Sua Senha?</a>
              </div>

              {error && <div className="alert alert-danger py-2 mb-3">{error}</div>}

              <button type="submit" className="login-submit-button" disabled={loading}>
                <span>{loading ? 'Entrando...' : 'Entrar'}</span>
                <i className="bi bi-arrow-right"></i>
              </button>

              <div className="login-card__register">
                <span>Ainda não tem cadastro?</span>{' '}
                <Link to="/cadastro">Registre-se</Link>
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
