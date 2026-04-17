import React, { useState } from "react";

export default function Cadastro() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    if (password !== confirmPassword) {
      setError("As senhas não coincidem.");
      return;
    }
    setLoading(true);
    // Simulação de cadastro
    setTimeout(() => {
      setLoading(false);
      setSuccess("Cadastro realizado com sucesso!");
      setNome("");
      setEmail("");
      setPassword("");
      setConfirmPassword("");
    }, 1200);
  };

  return (
    <div className="d-flex align-items-center justify-content-center" style={{ minHeight: "70vh" }}>
      <form
        className="p-4 rounded shadow"
        style={{
          minWidth: 320,
          maxWidth: 400,
          width: "100%",
          background: "#fff",
          border: "1px solid #eee",
        }}
        onSubmit={handleSubmit}
        autoComplete="off"
      >
        <div className="text-center mb-4">
          <img src="/assets/sulavi-logo.png" alt="Sulavi" style={{ height: 54, marginBottom: 12 }} />
          <h2 className="fw-bold mb-1" style={{ color: "var(--color-primary)" }}>Cadastre-se</h2>
          <div className="text-muted" style={{ fontSize: "0.98rem" }}>Crie sua conta para aproveitar todos os benefícios!</div>
        </div>

        <div className="mb-3">
          <label htmlFor="nome" className="form-label fw-semibold">Nome completo</label>
          <input
            type="text"
            className="form-control"
            id="nome"
            placeholder="Digite seu nome"
            value={nome}
            onChange={e => setNome(e.target.value)}
            required
          />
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
          />
        </div>

        <div className="mb-2">
          <label htmlFor="password" className="form-label fw-semibold">Senha</label>
          <div className="input-group">
            <input
              type={showPassword ? "text" : "password"}
              className="form-control"
              id="password"
              placeholder="Crie uma senha"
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

        <div className="mb-3">
          <label htmlFor="confirmPassword" className="form-label fw-semibold">Confirme a senha</label>
          <input
            type={showPassword ? "text" : "password"}
            className="form-control"
            id="confirmPassword"
            placeholder="Repita a senha"
            value={confirmPassword}
            onChange={e => setConfirmPassword(e.target.value)}
            required
            minLength={6}
          />
        </div>

        {error && <div className="alert alert-danger py-2 mb-3">{error}</div>}
        {success && <div className="alert alert-success py-2 mb-3">{success}</div>}

        <button
          type="submit"
          className="btn btn-sulavi-primary w-100 fw-bold"
          style={{ fontSize: "1.1rem", padding: "0.7rem 0" }}
          disabled={loading}
        >
          {loading ? <span className="spinner-border spinner-border-sm me-2" role="status" /> : null}
          Cadastrar
        </button>

        <div className="text-center mt-4">
          <span className="text-muted">Já tem uma conta?</span>{" "}
          <a href="/login" style={{ color: "var(--color-quinary)", fontWeight: 600 }}>Entrar</a>
        </div>
      </form>
    </div>
  );
}
