import React, { useState } from "react";
import "./styles/App.css";

const produtos = [
  {
    nome: "Top Alcinado com Decote Alto",
    preco: "R$99,90",
    precoParcela: "R$9,99",
    imagem: "/assets/produtos/top-alcinado.jpg"
  },
  {
    nome: "Macaquinho com Decote Reto",
    preco: "R$159,90",
    precoParcela: "R$15,99",
    imagem: "/assets/produtos/macaquinho-decote.jpg"
  },
  {
    nome: "Calça Legging com Cós em V",
    preco: "R$169,90",
    precoParcela: "R$16,99",
    imagem: "/assets/produtos/legging-v.jpg"
  },
  {
    nome: "Calça Legging sem Gancho",
    preco: "R$159,90",
    precoParcela: "R$15,99",
    imagem: "/assets/produtos/legging-sem-gancho.jpg"
  }
];

export default function LancamentosSection() {
  const [start, setStart] = useState(0);
  const visible = 4;

  const prev = () => setStart((s) => Math.max(0, s - 1));
  const next = () => setStart((s) => Math.min(produtos.length - visible, s + 1));

  return (
    <section className="lancamentos-section">
      <div className="lancamentos-header">
        <h2>LANÇAMENTO</h2>
        <a href="#" className="ver-tudo">Ver tudo</a>
      </div>
      <div className="lancamentos-carousel">
        <button className="carousel-btn" onClick={prev} disabled={start === 0}>&lt;</button>
        <div className="lancamentos-list">
          {produtos.slice(start, start + visible).map((p, i) => (
            <div className="produto-card" key={p.nome}>
              <div className="produto-img-wrap">
                <img src={p.imagem} alt={p.nome} className="produto-img" />
                <button className="fav-btn" aria-label="Favoritar">♡</button>
              </div>
              <div className="produto-info">
                <div className="produto-nome">{p.nome}</div>
                <div className="produto-preco">{p.preco}</div>
                <div className="produto-parcela">ou 10x de {p.precoParcela}</div>
              </div>
            </div>
          ))}
        </div>
        <button className="carousel-btn" onClick={next} disabled={start >= produtos.length - visible}>&gt;</button>
      </div>
    </section>
  );
}
