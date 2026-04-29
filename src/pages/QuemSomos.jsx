export default function QuemSomos() {
  const valores = [
    { icone: 'bi-gem', titulo: 'Matérias Nobres', descricao: 'Selecionamos acabamentos, ferragens e texturas que transmitem uma presença silenciosamente luxuosa.' },
    { icone: 'bi-stars', titulo: 'Ritmo de Atelier', descricao: 'Coleções pequenas, lançadas com intenção, para preservar a raridade e a consistência estética.' },
    { icone: 'bi-heart', titulo: 'Experiência Reservada', descricao: 'Atendimento próximo e acesso prioritário para quem faz parte do círculo Sulavi.' },
  ];

  return (
    <div className="quem-somos-page">
      <div className="quem-somos-hero">
        <div className="page-shell">
          <span className="produtos-page-eyebrow">Nossa História</span>
          <h1>Quem Somos</h1>
          <p>
            A Sulavi nasceu em Recife — PE, do desejo de criar peças que vão além da moda: objetos de desejo,
            pensados com atenção ao detalhe e respeito à mulher que os carrega.
          </p>
        </div>
      </div>

      <div className="page-shell quem-somos-valores">
        <h2>Nossos Valores</h2>
        <div className="valores-grid">
          {valores.map(v => (
            <div key={v.titulo} className="valor-card">
              <i className={`bi ${v.icone} valor-icone`}></i>
              <h3>{v.titulo}</h3>
              <p>{v.descricao}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="quem-somos-missao page-shell">
        <div className="missao-card">
          <h2>Nossa Missão</h2>
          <p>
            Oferecer produtos que unem design, funcionalidade e sofisticação — criados para durar e
            encantar, de Recife para o mundo.
          </p>
        </div>
      </div>
    </div>
  );
}
