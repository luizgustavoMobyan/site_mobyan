// Conteúdo da página "Sustentabilidade". Troque os textos entre [colchetes] pelos reais.
// Imagens: salve em public/sustentabilidade/ e informe o caminho (ex.: "/sustentabilidade/hero.webp").
// Enquanto o campo for null, a página mostra um bloco de cor no lugar da imagem.

type Img = { src: string | null; alt: string };

export const sustainabilityHero = {
  // Use **texto** para destacar um trecho com a cor da marca
  title: "Movendo o mundo de forma sustentável, conectando possibilidades, transformando negócios.",
  text: "Na Mobyan a sustentabilidade tem um papel central na nossa estratégia, buscando construir uma jornada com soluções inovadoras e que geram impacto positivo.",
  image: { src: "/sustentabilidade/hero-sustentabilidade.webp", alt: "Sustentabilidade" } as Img,
};

export const commitment = {
  title: "Compromisso com a Sustentabilidade",
  paragraphs: [
    "Estamos comprometidos em integrar fatores sociais, ambientais e de governança (ESG) em nosso planejamento estratégico, geração de valor e práticas de negócio, tendo a inovação como principal pilar viabilizador.",
    "A Mobyan registra, avalia e controla o desempenho de sua estratégia e objetivos com base em diretrizes globais, como o GRI (Global Reporting Initiative) e o GHG Protocol. Estamos alinhados a 10 dos 17 Objetivos de Desenvolvimento Sustentável (ODS) da Agenda 2030 da ONU.",
  ],
  image: { src: "/sustentabilidade/sustentabiliade.webp", alt: "Compromisso com a Sustentabilidade" } as Img,
};

// Materialidade: abas por pilar (E, S, G). Cada pilar tem uma lista de temas.
export const materiality = {
  title: "Materialidade: nossos compromissos e prioridades por pilar",
  intro: "A Materialidade ESG é o processo que orienta nossa estratégia de sustentabilidade. \n\nCom apoio de consultoria externa, ouvimos stakeholders e analisamos documentos para identificar os nove **temas mais relevantes** para a Mobyan, garantindo a priorização de iniciativas que gerem resultados sustentáveis de longo prazo.",
  pillars: [
    {
      letter: "E",
      name: "Pilar Ambiental",
      sdgs: [
    { src: "/sustentabilidade/SDG-12.svg", alt: "ODS 12: Consumo e produção responsáveis" },
    { src: "/sustentabilidade/SDG-7.svg", alt: "ODS 7: Energia limpa e acessível" },
    { src: "/sustentabilidade/SDG-13.svg", alt: "ODS 13: Ação contra a mudança global do clima" },
      ],
      items: [
        { title: "Engajamento da Cadeia de Valor", text: "Envolver parceiros em iniciativas de sustentabilidade e homologar fornecedores com critérios socioambientais." },
        { title: "Gestão de Pessoas", text: "Promover retenção de talentos e desenvolvimento contínuo por meio de capacitação." },
        { title: "Saúde e Segurança", text: "Assegurar melhorias constantes na segurança ocupacional, física e mental dos colaboradores." },
        { title: "Diversidade e Inclusão", text: "Ampliar a diversidade em todos os níveis, com comitês, vagas afirmativas e ações de letramento." },
      ],
    },
    {
      letter: "S",
      name: "Pilar Social",
      sdgs: [
    { src: "/sustentabilidade/SDG-17.svg", alt: "ODS 12: Consumo e produção responsáveis" },
    { src: "/sustentabilidade/SDG-12.svg", alt: "ODS 7: Energia limpa e acessível" },
    { src: "/sustentabilidade/SDG-5.svg", alt: "ODS 13: Ação contra a mudança global do clima" },
    { src: "/sustentabilidade/SDG-8.svg", alt: "ODS 13: Ação contra a mudança global do clima" },
    { src: "/sustentabilidade/SDG-3.svg", alt: "ODS 13: Ação contra a mudança global do clima" },
    { src: "/sustentabilidade/SDG-10.svg", alt: "ODS 13: Ação contra a mudança global do clima" },
      ],
      items: [
        { title: "Engajamento da Cadeia de Valor", text: "Engajar parceiros comerciais para o desenvolvimento de iniciativas alinhadas à estratégia de sustentabilidade e homologar fornecedores através de critérios socioambientais." },
        { title: "Gestão de Pessoas e Relações de Trabalho", text: "Garantir um ambiente de trabalho que fomente a retenção de talentos e promova iniciativas de desenvolvimento contínuo, como a capacitação em novas competências." },
        { title: "Saúde e Segurança do Trabalho", text: "Como valor inegociável para a Mobyan, promover constantemente melhorias na segurança ocupacional, física e mental dos colaboradores diretos e indiretos da companhia." },
        { title: "Diversidade e Inclusão", text: "Promover a diversidade e inclusão em todos os níveis da companhia, garantindo a existência de espaços seguros como Comitês de Afinidade e Comitê de Diversidade, executar vagas afirmativas e conduzir atividades de letramento." },
      ],
    },
    {
      letter: "G",
      name: "Pilar de Governança",
      sdgs: [
    { src: "/sustentabilidade/SDG-9.svg", alt: "ODS 12: Consumo e produção responsáveis" },
    { src: "/sustentabilidade/SDG-17.svg", alt: "ODS 7: Energia limpa e acessível" },
    { src: "/sustentabilidade/SDG-15.svg", alt: "ODS 13: Ação contra a mudança global do clima" },
      ],
      items: [
        { title: "Inovação e Digitalização", text: "Fomentar cultura inovadora e digital, com programas de ideias e melhoria contínua para otimizar processos e gerar valor." },
        { title: "Governança e Gestão de Riscos", text: "Definir responsabilidades, metas e indicadores, acompanhando iniciativas e riscos ESG e de negócio." },
        { title: "Ética e Transparência", text: "Adotar boas práticas de transparência e mitigar práticas antiéticas em todos os relacionamentos." },
      ],
    },
  ],
};

// Metas de longo prazo. "value" conta de zero até o número quando aparece na tela.
export const goals = {
  title: "Garantindo o futuro:\nMetas ESG 2030 da Mobyan",
  intro: "Temos como objetivo conectar negócios e pessoas de forma sustentável. Assumimos quatro metas de longo prazo, alinhadas aos Objetivos de Desenvolvimento Sustentável (ODS) da ONU, para promover mudanças significativas na forma como operamos.",
  items: [
    { icon: "/sustentabilidade/gee.svg", text: "Compromisso em reduzir em 70% as emissões de gases de efeito estufa (Escopo 1 e 2), comparado às emissões de 2022."},
    { icon: "/sustentabilidade/planeta.svg", text: "Iremos neutralizar 100% das emissões remanescentes nos escopos 1, 2 e 3 através da aquisição de créditos de Carbono." },
    { icon: "/sustentabilidade/mulheres.svg", text: "Buscamos diversidade em nossa liderança através da meta de garantir que 50% de nossos líderes sejam mulheres e outros grupos subrepresentados." },
    { icon: "/sustentabilidade/reciclagem.svg", text: "Destinação de 100% dos resíduos gerados pelas nossas unidades para reciclagem, compostagem ou coprocessamento" },
  ],
};

// ATENÇÃO: só publique selos e certificações que a empresa realmente possui.
export const seals = {
  title: "Selos e Compromissos",
  intro: "Buscamos constantemente certiﬁcações de boas práticas sustentáveis, que atestem nossos compromissos com a construção de negócios mais conscientes.",
  items: [
    { name: "Empresa B Certificada", text: "A Mobyan agora faz parte da comunidade global de líderes que usam os negócios como força para o bem. A certificação atesta o cumprimento de altos padrões de desempenho social e ambiental, responsabilidade legal e transparência", logo: "/sustentabilidade/BCORP.png" },
    { name: "Pacto Global da ONU", text: "A Mobyan é signatária do Pacto Global da ONU desde 2022. Ao aderirmos ao movimento, assumimos o compromisso de contribuir para alcançar os 17 Objetivos de Desenvolvimento Sustentável(ODS) da ONU.", logo: "/sustentabilidade/onu-global.webp" },
    { name: "Selo FSC", text: "A Forest Stewardship Council é uma certificação internacional que garante o manejo florestal responsável e sustentável. Na Mobyan, 100% das nossas caixas são de origem certificada.", logo: "/sustentabilidade/fsc.webp" },
    { name: "Empresa Cidadã", text: "O programa Empresa Cidadã, incentivo do governo federal, amplia a licença maternidade em 60 dias e a licença paternidade em 15 dias.", logo: "/sustentabilidade/empresa-cidada.webp" },
    { name: "Energia Limpa", text: "Selo concedido pela Lead Energy, que garante que 100% de nossa energia elétrica adquirida em Barueri (SP) é oriunda exclusivamente de fontes renováveis.", logo: "/sustentabilidade/energia-verde.webp" },
    { name: "Prata GHG", text: "Conquistamos o Selo Prata no Programa Brasileiro GHG Protocol, uma importante referência no registro público de emissões de GEE no Brasil, reforçando nosso compromisso com a transparência e a responsabilidade climática.", logo: "/sustentabilidade/ghg.webp" },
    { name: "Impacto Positivo ODS", text: "A Great People reconheceu a Mobyan com a Certificação evidenciando sua contribuição para os Objetivos de Desenvolvimento Sustentável da ONU.", logo: "/sustentabilidade/ods.webp" },
    { name: "Impacto Positivo ESG", text: "A Great People reconheceu a Mobyan com o Selo Impacto Positivo ESG, destacando suas boas práticas e a maturidade nos pilares social, ambiental e de governança.", logo: "/sustentabilidade/esg.webp" },
  ],
};

export const documents = {
  title: "Relatório de Sustentabilidade e documentos",
  text: "Compartilhamos de forma pública as seguintes políticas e códigos que orientam nossos compromissos com a agenda de sustentabilidade de companhia.",
  cta: { label: "Acesse os documentos", href: "/sustentabilidade/relatorios-e-politicas" }, // link da página ou do PDF
  image: { src: "/sustentabilidade/relatorio_sustentabilidade.png", alt: "Relatório de Sustentabilidade" } as Img,
};

// Dois cards finais. Os ids (gee e social) são âncoras usadas pelo menu.
export const explore = [
  {
    id: "gee",
    title: "Gestão de emissões de GEE",
    text: "O monitoramento das emissões de Gases de Efeito Estufa (GEE) faz parte da nossa jornada rumo a uma economia de baixo carbono e é um pilar da nossa estratégia ESG.",
    cta: { label: "Saiba mais", href: "/sustentabilidade/gestao-gee" },
    image: { src: "/sustentabilidade/gee.webp", alt: "Gestão de emissões de GEE" } as Img,
  },
  {
    id: "social",
    title: "Responsabilidade Social",
    text: "Conheça nossos Relatórios de Sustentabilidade e outros documentos que refletem nossos compromissos e práticas em ESG.",
    cta: { label: "Saiba mais", href: "/sustentabilidade/responsabilidade-social" },
    image: { src: "/sustentabilidade/responsabilidade-social.webp", alt: "Responsabilidade Social" } as Img,
  },
];
