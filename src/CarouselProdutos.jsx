import React, { useState } from "react";
import "./styles/App.css";

const produtos = [
  {
    nome: "Bolsa Clássica",
    imagem: "/assets/produtos/bolsa-classica.jpg",
    descricao: "Elegância e praticidade para o dia a dia."
  },
  {
    nome: "Mochila Urbana",
    imagem: "/assets/produtos/mochila-urbana.jpg",
    descricao: "Ideal para quem busca conforto e estilo."
  },
  {
    nome: "Bolsa de Praia",
    imagem: "/assets/produtos/bolsa-praia.jpg",
    descricao: "Perfeita para momentos de lazer ao sol."
  }
];

export default function CarouselProdutos() {
  const [index, setIndex] = useState(0);

  const prev = () => setIndex((i) => (i === 0 ? produtos.length - 1 : i - 1));
  const next = () => setIndex((i) => (i === produtos.length - 1 ? 0 : i + 1));

  return (
    <div className="carousel-produtos">
      <button className="carousel-btn" onClick={prev} aria-label="Anterior">&#60;</button>
      <div className="carousel-content">
        <img src={produtos[index].imagem} alt={produtos[index].nome} className="carousel-img" />
        <h3>{produtos[index].nome}</h3>
        <p>{produtos[index].descricao}</p>
      </div>
      <button className="carousel-btn" onClick={next} aria-label="Próximo">&#62;</button>
    </div>
  );
}
