import React from "react";

import LancamentosSection from "./LancamentosSection";

function Home() {
  return (
    <div>
      <h1>Bem-vindo à Sulavi Bags!</h1>
      <p>Conheça nossos produtos e novidades.</p>
      <LancamentosSection />
      <CarouselProdutos />
    </div>
  );
}

export default Home;