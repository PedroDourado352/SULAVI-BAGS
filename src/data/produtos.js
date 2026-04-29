export const catalogo = [
  // BAGS
  { id: 1, nome: "Bolsa Atelier Lumière", categoria: "bags", preco: 189.90, precoParcela: 18.99, tag: "Lançamento", destaque: true, maisVendido: true, cor: "#c893d9" },
  { id: 2, nome: "Bolsa Noir Impériale", categoria: "bags", preco: 214.90, precoParcela: 21.49, tag: "Favorita", destaque: true, maisVendido: true, cor: "#4a1f58" },
  { id: 3, nome: "Bolsa Velvet Reserve", categoria: "bags", preco: 236.90, precoParcela: 23.69, tag: "Lote Limitado", destaque: true, cor: "#7f5b82" },
  { id: 4, nome: "Bolsa Rosé Classique", categoria: "bags", preco: 159.90, precoParcela: 15.99, cor: "#edc6f4" },
  { id: 5, nome: "Bolsa Palma Miele", categoria: "bags", preco: 179.90, precoParcela: 17.99, cor: "#d4a8b0" },
  { id: 6, nome: "Bolsa Onyx Tote", categoria: "bags", preco: 249.90, precoParcela: 24.99, tag: "Novo", cor: "#2c1330" },
  // CARTEIRAS
  { id: 7, nome: "Carteira Slim Velours", categoria: "carteiras", preco: 89.90, precoParcela: 8.99, cor: "#a667b8" },
  { id: 8, nome: "Carteira Métier Classic", categoria: "carteiras", preco: 99.90, precoParcela: 9.99, maisVendido: true, cor: "#4a1f58" },
  { id: 9, nome: "Carteira Zip Rosado", categoria: "carteiras", preco: 79.90, precoParcela: 7.99, cor: "#edc6f4" },
  { id: 10, nome: "Carteira Envelope Nude", categoria: "carteiras", preco: 95.90, precoParcela: 9.59, cor: "#d4a8b0" },
  // ACESSÓRIOS
  { id: 11, nome: "Porta-Chaves Velvet", categoria: "acessorios", preco: 39.90, precoParcela: 3.99, cor: "#7f5b82" },
  { id: 12, nome: "Nécessaire Pérola", categoria: "acessorios", preco: 69.90, precoParcela: 6.99, maisVendido: true, cor: "#c893d9" },
  { id: 13, nome: "Cinto Couro Fino", categoria: "acessorios", preco: 79.90, precoParcela: 7.99, cor: "#2c1330" },
  { id: 14, nome: "Lenço Seda Floral", categoria: "acessorios", preco: 59.90, precoParcela: 5.99, cor: "#edc6f4" },
  // OUTLET
  { id: 15, nome: "Bolsa Madeleine", categoria: "bags", preco: 99.90, precoOriginal: 189.90, precoParcela: 9.99, outlet: true, cor: "#7f5b82" },
  { id: 16, nome: "Carteira Bordeaux", categoria: "carteiras", preco: 49.90, precoOriginal: 89.90, precoParcela: 4.99, outlet: true, cor: "#4a1f58" },
  { id: 17, nome: "Bolsa Mini Bouquet", categoria: "bags", preco: 119.90, precoOriginal: 214.90, precoParcela: 11.99, outlet: true, cor: "#c893d9" },
];

export const fmt = (n) => n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

export const destaques = catalogo.filter(p => p.destaque);
export const maisVendidos = catalogo.filter(p => p.maisVendido);
export const outlet = catalogo.filter(p => p.outlet);
export const bags = catalogo.filter(p => p.categoria === 'bags' && !p.outlet);
export const carteiras = catalogo.filter(p => p.categoria === 'carteiras' && !p.outlet);
export const acessorios = catalogo.filter(p => p.categoria === 'acessorios');
