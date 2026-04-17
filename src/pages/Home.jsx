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
    <div className="luxury-home">
      <section className="luxury-hero page-shell">
        <div className="luxury-hero-copy liquid-glass">
          <p className="luxury-kicker">Colecao 2026 · Luxo em edicao limitada</p>
          <h1>Bolsas que transformam presenca em assinatura.</h1>
          <p className="luxury-lead">
            Uma pagina de destino pensada para destacar exclusividade, narrativa de marca e uma curadoria de pecas
            sofisticadas para clientes que compram com criterio.
          </p>

          <div className="luxury-hero-actions">
            <a className="luxury-button luxury-button-primary" href="#membros">Solicitar acesso exclusivo</a>
            <a className="luxury-button luxury-button-secondary" href="#colecao">Explorar colecao</a>
          </div>

          <dl className="luxury-stats" aria-label="Indicadores da colecao Sulavi">
            <div>
              <dt>12</dt>
              <dd>Modelos curados por temporada</dd>
            </div>
            <div>
              <dt>48h</dt>
              <dd>Janela antecipada para membros</dd>
            </div>
            <div>
              <dt>100%</dt>
              <dd>Foco em acabamento premium e tiragem reduzida</dd>
            </div>
          </dl>
        </div>

        <div className="luxury-hero-visual">
          <div className="luxury-hero-card liquid-glass">
            <span className="luxury-floating-note">Preview privado</span>
            <img src={bolsaClassica} alt="Bolsa Sulavi em acabamento classico premium" className="luxury-hero-image" />
            <div className="luxury-hero-caption">
              <p>Capsula Atelier</p>
              <strong>Forma escultural, brilho contido e elegancia atemporal.</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="luxury-story-band">
        <div className="page-shell luxury-story-grid">
          <div>
            <p className="luxury-section-label">Narrativa da marca</p>
            <h2>Exclusividade nao se anuncia em excesso. Ela se percebe no detalhe.</h2>
          </div>
          <p>
            Cada secao desta pagina conduz a cliente por uma historia: o desejo inicial, a descoberta das pecas, os
            valores da marca e o convite final para um clube com beneficios reservados. O resultado e uma jornada mais
            editorial do que promocional.
          </p>
        </div>
      </section>

      <section className="luxury-collection page-shell" id="colecao">
        <div className="luxury-section-heading">
          <div>
            <p className="luxury-section-label">Apresentacao sofisticada</p>
            <h2>Colecao em destaque</h2>
          </div>
          <p>
            Cards com leitura limpa, espacos amplos e vidro liquido para reforcar profundidade sem perder sobriedade.
          </p>
        </div>

        <div className="luxury-product-grid">
          {featuredProducts.map((product) => (
            <article className="luxury-product-card liquid-glass" key={product.name}>
              <div className="luxury-product-media">
                <img src={bolsaClassica} alt={product.name} />
                <span>{product.tag}</span>
              </div>
              <div className="luxury-product-content">
                <h3>{product.name}</h3>
                <p>{product.description}</p>
                <div className="luxury-product-footer">
                  <strong>{product.price}</strong>
                  <button type="button">Ver selecao</button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="luxury-editorial page-shell">
        <div className="luxury-editorial-panel liquid-glass">
          <div>
            <p className="luxury-section-label">Storytelling comercial</p>
            <h2>Da materia-prima ao gesto final de vestir, tudo foi desenhado para parecer raro.</h2>
          </div>
          <p>
            Em vez de acumular ofertas, a landing valoriza composicao, silencio visual e argumentos de desejo. Isso
            posiciona a Sulavi como marca premium e cria uma percepcao de acesso restrito antes mesmo do clique.
          </p>
        </div>
      </section>

      <section className="luxury-values page-shell">
        <div className="luxury-section-heading">
          <div>
            <p className="luxury-section-label">Valores premium</p>
            <h2>Os pilares que sustentam a exclusividade Sulavi</h2>
          </div>
          <p>
            Linguagem de marca, materiais e atendimento trabalham juntos para sustentar o posicionamento de luxo.
          </p>
        </div>

        <div className="luxury-values-grid">
          {brandValues.map((value) => (
            <article className="luxury-value-card liquid-glass" key={value.title}>
              <h3>{value.title}</h3>
              <p>{value.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="luxury-membership page-shell" id="membros">
        <div className="luxury-membership-card liquid-glass">
          <div>
            <p className="luxury-section-label">CTA exclusivo para membros</p>
            <h2>Entre na lista reservada para previews, acesso antecipado e convites privados.</h2>
            <p>
              Antes da abertura publica, as membros recebem prioridade de compra, conteudo editorial e comunicacao
              dedicada sobre novas capsulas.
            </p>
          </div>

          <form className="luxury-membership-form">
            <label htmlFor="member-email">E-mail para convite</label>
            <input id="member-email" type="email" placeholder="nome@exemplo.com" />
            <button type="submit" className="luxury-button luxury-button-primary">Quero acesso privado</button>
          </form>
        </div>
      </section>
    </div>
  );
}

export default Home;