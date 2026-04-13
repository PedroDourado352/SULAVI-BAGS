import React from "react";


import HeroSection from "./HeroSection";
import LancamentosSection from "./LancamentosSection";

function Home() {
  return (
    <div>
      <HeroSection />
      <div className="centralizado-home">
        <p>Nossos produtos!</p>
        <h1>Peças em destaque da nossa coleção.</h1>
      </div>
      <LancamentosSection />
    </div>
  );
}

export default Home;