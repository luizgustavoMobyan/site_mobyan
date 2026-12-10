// Conteúdo da página "Soluções". Troque os textos entre [colchetes] pelos reais.
// Imagens: salve em public/solucoes/ e informe o caminho (ex.: "/solucoes/laboratorio.webp").
// Enquanto o campo for null, a página mostra um bloco de cor no lugar da foto.

type Img = { src: string | null; alt: string };

export const solutionsHero = {
  title: "Soluções de ponta a ponta para seus aparelhos eletrônicos e Supply Chain",
  intro: "Da performance do técnico em campo à eficiência da sua operação, a Mobyan oferece um ecossistema integrado de soluções.",
  // Mosaico de fotos em 3 colunas. "ratio" é a proporção de cada foto (classe do Tailwind).
  // Coluna 1 (ponta esquerda)
  left: { src: "/solucoes/mobyan_colaboradora-organizando-pedidos.png", alt: "Colaboradora sorrindo em um armazém, organizando pedidos" },

  // Coluna 2 (3 fotos empilhadas)
  midLeft: [
    { src: "/solucoes/mobyan_esteira-producao-fabrica_edited.jpg", alt: "Esteira com produtos em um centro de distribuição" },
    { src: "/solucoes/mobyan_organizando-caixas-embalagem.png", alt: "Colaboradora organizando equipamentos em uma caixa" },
    { src: "/solucoes/mobyan_baterias-de-dispositivos.png", alt: "Baterias de dispositivos em carregamento" },
  ],

  // Coluna 3 (centro, foto vertical grande: 1571x1989)
  center: { src: "/solucoes/solucoes-mobyan.webp", alt: "Técnica fazendo o reparo de um equipamento" },

  // Coluna 4 (3 fotos empilhadas)
  midRight: [
    { src: "/solucoes/mobyan_linha-producao-eletronicos.png", alt: "Equipamentos eletrônicos em uma linha de produção" },
    { src: "/solucoes/mobyan_verificacao-de-dispositivo-pagamento.png", alt: "Colaboradora verificando uma maquininha de pagamento" },
    { src: "/solucoes/mobyan_colaborador-embalando-produtos.png", alt: "Colaborador embalando produtos para expedição" },
  ],

  // Coluna 5 (ponta direita)
  right: { src: "/solucoes/mobyan_colaborador-entregando-pedido.png", alt: "Entregador de moto entregando um pacote" },
};

// Os blocos alternam sozinhos: imagem à esquerda, imagem à direita, e assim por diante.
export const solutionBlocks: {
  slug: string; title: string; lead: string; text: string; image: Img;
}[] = [
  {
    slug: "servicos-tecnicos",
    title: "Serviços Técnicos",
    lead: "Em nossos laboratórios, tecnologia de ponta e expertise se unem para garantir o nível de qualidade.",
    text: "Utilizamos hardware dedicado, como a tecnologia JIGA para testes de precisão em componentes, e ultrassom para a recuperação estética de peças, garantindo que cada equipamento retorne à operação com performance e aparência de novo.",
    image: { src: "/solucoes/mobyan_reparo-tecnicos-page.jpg", alt: "Serviços Técnicos" },
  },
  {
    slug: "gestao-e-distribuicao",
    title: "Gestão e Distribuição",
    lead: "Nós aplicamos tecnologia e inteligência para transformar sua logística em um pilar estratégico.",
    text: "Por meio de nossos postos avançados e dedicados, posicionamos seu estoque mais perto do cliente final, o que nos permite alcançar uma agilidade ímpar e realizar entregas, transformando o seu prazo de entrega em uma poderosa vantagem competitiva.",
    image: { src: "/solucoes/gestao-e-distribuicao.webp", alt: "Gestão e Distribuição" },
  },
  {
    slug: "atendimento-especializado",
    title: "Atendimento Especializado",
    lead: "Nossa equipe de campo é a extensão da sua marca, equipada com tecnologia para garantir uma experiência transparente e eficiente.",
    text: "Através da nossa tecnologia, a sua empresa acompanha cada etapa do atendimento em tempo real, enquanto nossa torre de monitoramento dá suporte proativo aos técnicos, assegurando a máxima performance em cada visita.",
    image: { src: "/solucoes/atendimento-especializado-page.png", alt: "Atendimento Especializado" },
  },
];

// ATENÇÃO: depoimentos reais exigem autorização do cliente. Não publique texto de exemplo.
export const testimonials = {
  title: "Depoimentos",
  items: [
    { quote: "[Depoimento do cliente.]", name: "[Nome]", role: "[Cargo, Empresa]", logo: null as string | null },
    { quote: "[Depoimento do cliente.]", name: "[Nome]", role: "[Cargo, Empresa]", logo: null as string | null },
    { quote: "[Depoimento do cliente.]", name: "[Nome]", role: "[Cargo, Empresa]", logo: null as string | null },
  ],
};

export const faq = {
  title: "Perguntas frequentes",
  intro: "[Uma frase apresentando as dúvidas mais comuns sobre as soluções.]",
  image: { src: null, alt: "[Descreva a foto]" } as Img,
  items: [
    { q: "[Pergunta 1]", a: "[Resposta explicativa.]" },
    { q: "[Pergunta 2]", a: "[Resposta explicativa.]" },
    { q: "[Pergunta 3]", a: "[Resposta explicativa.]" },
    { q: "[Pergunta 4]", a: "[Resposta explicativa.]" },
  ],
};

export const solutionsCta = {
  title: "E se sua operação tivesse alcance nacional com custos otimizados?",
  text: "Nossa expertise e malha logística em todo o Brasil são a combinação ideal para reduzir despesas e simplificar sua cadeia de suprimentos e manutenção.",
  button: { label: "Entre em contato", href: "/contato" },
  image: { src: "/solucoes/mobyan-linha-producao-automatizada-page.jpg", alt: "Linha de Produção Automatizada" } as Img,
};
