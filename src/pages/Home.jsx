import React from "react";
import bolsaClassica from "../assets/produtos/bolsa-classica.jpg";

const featuredProducts = [
  {
    name: "Atelier Lumiere",
    description: "Estrutura marcante em couro texturizado com acabamento dourado discreto.",
    price: "R$ 1.890",
    tag: "Edição curada"
  },
  {
    name: "Noir Imperiale",
    description: "Silhueta arquitetônica para transitar entre eventos, viagens e rotina refinada.",
    price: "R$ 2.140",
    tag: "Favorita das membros"
  },
  {
    name: "Velvet Reserve",
    description: "Interior amplo, toque macio e presença pensada para compor looks autorais.",
    price: "R$ 2.360",
    tag: "Lote limitado"
  }
];

const brandValues = [
  {
    title: "Matérias nobres",
    description: "Seleção de acabamentos, ferragens e texturas para uma presença silenciosamente luxuosa."
  },
  {
    title: "Ritmo de atelier",
    description: "Coleções pequenas, lançadas com intenção, para preservar raridade e consistência estética."
  },
  {
    title: "Experiência reservada",
    description: "Atendimento próximo, convites antecipados e acesso prioritário para quem faz parte do círculo Sulavi."
  }
];

function Home() {
  return (
    <div>
      <h1>Home Page</h1>
    </div>

  );
}

export default Home;