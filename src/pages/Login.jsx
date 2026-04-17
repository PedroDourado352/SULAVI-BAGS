import React, { useState } from "react";

export default function Login() {  /* */
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    // Simulação de autenticação
    setTimeout(() => {
      setLoading(false);
      if (email === "user@email.com" && password === "123456") {
        alert("Login realizado com sucesso!");
      } else {
        setError("E-mail ou senha inválidos.");
      }
    }, 1200);
  };

  return (
    <div className="d-flex align-items-center justify-content-center" style={{ minHeight: "70vh" }}>
      <form
        className="p-4 rounded shadow"
        style={{
          minWidth: 320,
          maxWidth: 380,
          width: "100%",
          background: "#fff",
          border: "1px solid #eee",
        }}
        onSubmit={handleSubmit}
        autoComplete="off"
      >
        <div className="text-center mb-4">
          <img src="/assets/sulavi-logo.png" alt="Sulavi" style={{ height: 54, marginBottom: 12 }} />
          <h2 className="fw-bold mb-1" style={{ color: "var(--color-primary)" }}>Entrar</h2>
          <div className="text-muted" style={{ fontSize: "0.98rem" }}>Bem-vindo de volta!</div>
        </div>

        <div className="mb-3">
          <label htmlFor="email" className="form-label fw-semibold">E-mail</label>
          <input
            type="email"
            className="form-control"
            id="email"
            placeholder="Digite seu e-mail"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
            autoFocus
          />
        </div>

        <div className="mb-2">
          <label htmlFor="password" className="form-label fw-semibold">Senha</label>
          <div className="input-group">
            <input
              type={showPassword ? "text" : "password"}
              className="form-control"
              id="password"
              placeholder="Digite sua senha"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
              minLength={6}
            />
            <button
              type="button"
              className="btn btn-outline-secondary"
              tabIndex={-1}
              onClick={() => setShowPassword((v) => !v)}
              aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"}
            >
              <i className={`bi ${showPassword ? "bi-eye-slash" : "bi-eye"}`}></i>
            </button>
          </div>
        </div>

        <div className="d-flex justify-content-between align-items-center mb-3">
          <a href="#" className="small" style={{ color: "var(--color-quinary)" }}>Esqueceu a senha?</a>
        </div>

        {error && <div className="alert alert-danger py-2 mb-3">{error}</div>}

        <button
          type="submit"
          className="btn btn-sulavi-primary w-100 fw-bold"
          style={{ fontSize: "1.1rem", padding: "0.7rem 0" }}
          disabled={loading}
        >
          {loading ? <span className="spinner-border spinner-border-sm me-2" role="status" /> : null}
          Entrar
        </button>

        <div className="text-center mt-4">
          <span className="text-muted">Não tem uma conta?</span>{" "}
          <a href="#" style={{ color: "var(--color-quinary)", fontWeight: 600 }}>Cadastre-se</a>
        </div>
      </form>
    </div>
  );
}
