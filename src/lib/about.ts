// Conteúdo da página "Quem somos". Troque os textos entre [colchetes] pelos reais.
// Imagens: coloque os arquivos em public/quem-somos/ e informe o caminho (ex.: "/quem-somos/hero.webp").
// Enquanto o campo for null, a página mostra um bloco de cor no lugar da foto.

export const aboutHero = {
  title: "Conectando pessoas, movendo negócios",
  paragraphs: [
    "A Mobyan nasceu com a experiência e expertise de mais de 20 anos da Paytec, contando com uma equipe altamente qualificada e uma das melhores infraestruturas do mercado.",
    "Unimos inteligência e precisão para transformar logística e gestão de equipamentos em vantagem competitiva.",
    "Com metodologias próprias e indicadores claros, entregamos operações que geram impacto real nos resultados.",],
  video: {
  src: "/quem-somos/institucional.mp4",
  poster: "/quem-somos/capa.webp",
  youtubeId: null as string | null,
  title: "Vídeo institucional da empresa",
          },
};

export const aboutStats = [
  { value: "+6.2M", label: "Itens movimentados/ano" },
  { value: "+320", label: "Pontos de distribuição" },
  { value: "+3.0M", label: "Expedições" },
  { value: "+3.4M", label: "Itens entregues/ano" },
  { value: "+1.3M", label: "Equipamentos inspecionados" },
];

export const aboutBase = {
  title: "A solidez que impulsiona o novo",
  paragraphs: [
    "Atualmente, a Mobyan conta com centro operacional estratégico em Barueri (SP).",
    "A partir dessa base, expandimos nossa presença por todo o país e atuamos de forma consultiva, garantindo",
    "eficiência, agilidade, inovação contínua e um foco constante nas soluções de maior retorno para nossos clientes."
  ],
};

// Linha do tempo: cada marco tem um ano e um ou mais acontecimentos.
export const timeline = [
  { year: "2001", items: [{ title: "Nasce a Mobyan, ainda sob nome de Paytec", text: "Nasce a empresa em Barueri/SP, maior polo de distribuição tecnológica brasileira." }] },
  { year: "2010", items: [{ title: "Consolidação de mercado", text: "Consolidação como operador logístico full service, especializado em todo o território nacional." }] },
  { year: "2020", items: [{ title: "Aquisição pelo Santander Brasil ", text: "Aquisição pelo Santander, trazendo mais confiabilidade, segurança e eficiência operacional." }] },
  { year: "2024", items: [{ title: "Inteligência e Automação Operacional", text: "Consolidação de nossas plataformas tecnológicas proprietárias, com foco na triagem automatizada na operação." }] },
  {
    year: "2025",
    items: [
      { title: "Expansão e consolidação multiclientes", text: "A chegada de novos clientes impulsiona nossa expansão, elevando nosso patamar tecnológico e de mercado." },
      { title: "Certificação Empresa B™", text: "Integramos o movimento global de líderes que usam os negócios como força para o bem, atendendo a altos padrões de impacto social e ambiental." },
    ],
  },
];

export const behaviors = {
  title: "Nossos Comportamentos",
  intro: "Acreditamos que a cultura se manifesta na prática. Por isso, nosso jeito de ser é guiado por três comportamentos que nos definem e nos impulsionam. São eles que fortalecem nossa reputação e orientam nossas decisões no dia a dia.",
  items: [
    { title: "Imaginar", icon: "/quem-somos/imaginar.svg",text: "Nós pensamos diferente. Sonhamos. Testamos. Falhamos. Aprendemos. Melhoramos." },
    { title: "Cuidar", icon: "/quem-somos/cuidar.svg", text: "Agimos com humildade, trazendo segurança para nossas equipes. Oferecemos todas as condições para crescermos juntos." },
    { title: "Simplificar", icon: "/quem-somos/simplificar.svg", text: "Trabalhamos para cumprir metas e objetivos." },
  ],
};

export const pillars = {
  title: "Nossa identidade é construída sobre três direcionadores fundamentais",
  items: [
    { title: "Mob", text: "Estamos sempre em constante movimento, para entregar o melhor serviço, com alta performance em busca de resultados." },
    { title: "Tech", text: "Inovação e cultura ágil fazem parte do nosso modo de ser e existir." },
    { title: "Gente", text: "Nossos colaboradores são nossos maiores ativos e segurança é o nosso valor inegociável." },
  ],
};

export const culture = {
  title: "Nosso jeito de ser:\nA cultura Mober",
  paragraphs: [
    "Ser Mober é ir além, impulsionando a satisfação de clientes, comunidades e colegas por meio da inovação, tecnologia e mobilidade.",
    "Valorizamos a criatividade e a eficiência, sempre com respeito às pessoas e foco na segurança em nossas operações. Nossa cultura é o que nos move, e temos orgulho de fazer parte do movimento Mobyan.",
    "Nossa missão é construir um mundo mais eficiente, onde negócios prosperam com facilidade e pessoas se conectam mais rápido.",
  ],
  cta: { label: "Ver vagas abertas", href: "https://vagasmobyan.gupy.io/" }, // link do portal de vagas
};

// Fotos da equipe e da operação. Adicione ou remova itens; a grade se ajusta.
export const gallery = {
  left: [
    { src: "/quem-somos/mobyan_equipe-trabalho-high-five.png", alt: "Equipe comemorando com um high five", width: 720, height: 480 },
    { src: "/quem-somos/colaborador-da-operacao-mobyan.webp", alt: "Colaborador da operação sorrindo", width: 743, height: 1001 },
    { src: "/quem-somos/mobyan_equipe-sorrindo-selfie.png", alt: "Colaboradoras tirando uma selfie na operação", width: 721, height: 480 },
  ],
  right: [
    { src: "/quem-somos/mobyan_colaboradoes-epi-estoque.png", alt: "Colaboradores de colete e capacete no estoque", width: 721, height: 480 },
    { src: "/quem-somos/mobyan_colaboradores-selfie-escritorio.png", alt: "Equipe em uma selfie de grupo no escritório", width: 721, height: 480 },
    { src: "/quem-somos/mobyan_colaboradoras-laptops-escritorio.png", alt: "Colaboradoras trabalhando com laptops", width: 720, height: 480 },
    { src: "/quem-somos/mobyan_operador-empilhadeira-estoque.png", alt: "Operador de empilhadeira no estoque", width: 721, height: 480 },
  ],
};
