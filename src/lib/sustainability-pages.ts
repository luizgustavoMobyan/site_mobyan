// Conteúdo das três páginas internas de Sustentabilidade. Troque os textos entre [colchetes] pelos reais.
// Imagens: salve em public/sustentabilidade/ e informe o caminho (ex.: "/sustentabilidade/hero-gee.webp").
// Documentos PDF: salve em public/documentos/ e informe o caminho (ex.: "/documentos/relatorio-2024.pdf").
// Enquanto uma imagem for null, a página mostra um bloco de cor no lugar dela.

type Img = { src: string | null; alt: string };
type Doc = { label: string; href: string };

/* ------------------------------------------------------------------ */
/* Relatórios e Políticas                                              */
/* ------------------------------------------------------------------ */
export const reportsPage = {
  meta: { title: "Relatórios e Políticas", description: "[Resumo da página em até 160 caracteres.]" },
  banner: {
    title: "**Relatórios de Sustentabilidade**",
    paragraphs: [ null ],
    image: { src: "/sustentabilidade/back-relatorios-tst.png", alt: "" } as Img,
  },
  reports: {
    title: "Relatórios de Sustentabilidade",
    items: [
      { label: "Relatório 2024", href: "/Mobyan- Relatório de Sustentabilidade - 2024.pdf" },
      { label: "Relatório 2023", href: "/Mobyan - Relatório de Sustentabilidade 2023.pdf" },
      { label: "Relatório 2022", href: "/Paytec - Relatório de Sustentabilidade - 2022.pdf" },
    ] as Doc[],
  },
  policies: {
    title: "Políticas e\ninstrumentos",
    text: "Aqui você encontra nossos arquivos de política e\nsustentabilidade, relação com stakeholders e código\nde ética. Acesse os documentos no link ao lado. 🡢",
    items: [
      { label: "Política de Sustentabilidade - ESG", href: "/Mobyan - Guia ESG.pdf" },
      { label: "Código de Conduta", href: "/Código de Conduta MobyanV6 - Atualizado 10.2026.pdf" },
      { label: "Código de Conduta de Fornecedores", href: "/Mobyan - Código de Conduta de Fornecedores.pdf" },
    ] as Doc[],
  },
};

/* ------------------------------------------------------------------ */
/* Gestão de emissões de GEE                                           */
/* ------------------------------------------------------------------ */
export const geePage = {
  meta: { title: "Gestão de emissões de GEE", description: "[Resumo da página em até 160 caracteres.]" },
  banner: {
    title: "Você sabe o que é Pegada de Carbono?",
    paragraphs: [
      "É o impacto que pessoas, empresas, eventos ou produtos têm no clima, medido pela quantidade de gases de efeito estufa que liberam.",
      "Reduzir é super importante para sermos mais sustentáveis e respeitar os limites do nosso planeta. Isso ajuda a conter problemas como calor extremo, secas, incêndios florestais e inundações.",
    ],
    image: { src: "/sustentabilidade/hero-gee.webp", alt: "[Descreva a imagem de fundo]" } as Img,
    cta: "Acesse nossos inventários",
  },
  initiatives: [
    { title: "Motos elétricas", text: "Mais de 50% da frota já é elétrica, reduzindo emissões de Escopo 1 e tornando nossa entrega mais sustentável.", icon: "/sustentabilidade/moto-eletrica.svg", },
    { title: "Abastecimento via etanol", text: "Tornamos obrigatório o uso de etanol em toda a frota a combustão, reduzindo nossa pegada de carbono de Escopo 1.", icon: "/sustentabilidade/abastecimento-via-etanol.svg", },
    { title: "Mercado livre de energia e geração distribuída", text: "Nossas unidades de Barueri e BH operam com 100% de energia renovável, neutralizando emissões de Escopo 2.", icon: "/sustentabilidade/energia.svg", },
    { title: "I-Rec", text: "Compramos I-Recs para garantir a rastreabilidade dessa energia renovável e zerar as emissões de Escopo 2.", icon: "/sustentabilidade/i-rec.svg", },
    { title: "Compra de Créditos de Carbono", text: "Iniciamos em 2024 a compra de Créditos de Carbono para Neutralizarmos parte das emissões do Escopo 1.", icon: "/sustentabilidade/mobyan-credito-carbono.svg", },
    { title: "Empilhadeiras Elétricas", text: "Empilhadeiras elétricas reduzem GEE, melhoram a qualidade do ar, são silenciosas e mais eficientes no consumo.", icon: "/sustentabilidade/empilhadeira-eletrica.svg", },
  ],
  helpTitle: "TESTE",
  strategy: {
    title: "Nossa estratégia\nclimática em movimento",
    paragraphs: [
      "O monitoramento das emissões de Gases de Efeito Estufa (GEE) faz parte da nossa jornada rumo a uma economia de baixo carbono e é um pilar da nossa estratégia ESG.",
      "Desde 2022, monitoramos nossas emissões de Gases de Efeito Estufa (GEE) com base nos princípios e diretrizes do GHG Protocol, contemplando os Escopos 1, 2 e 3.",
      "Em 2024, submetemos nosso inventário para verificação no Programa Brasileiro GHG Protocol e conquistamos o Selo Prata, reforçando nosso compromisso com a gestão transparente e responsável dos impactos climáticos da nossa operação.",
    ],
    image: { src: null, alt: "[Descreva a foto]" } as Img,
  },
  inventories: {
    title: "Emissões de Gases de Efeito Estufa",
    text: "Inventariamos nossas emissões de gases de efeito estufa (GEE) desde 2022, considerando este nosso ano base. Desde então, passamos a acompanhar mensalmente nossas emissões de CO2, que fazem parte da composição da meta coletiva da companhia, e a reportar anualmente nosso Inventário de Carbono - GEE.",
    items: [
      { label: "Inventário de Carbono 2023", href: "/Mobyan - Inventário de Carbono - 2023.pdf" },
      { label: "Inventário de Carbono 2022", href: "/Mobyan - Inventário de Carbono - 2022.pdf" },
    ] as Doc[],
    image: { src: "/sustentabilidade/mobyan_gestao-gee.webp", alt: "[Descreva a foto]" } as Img,
  },
};

/* ------------------------------------------------------------------ */
/* Responsabilidade Social                                             */
/* ------------------------------------------------------------------ */
export const socialPage = {
  meta: { title: "Responsabilidade Social", description: "[Resumo da página em até 160 caracteres.]" },
  banner: {
    title: "O valor “Cuidar” faz parte da nossa essência",
    paragraphs: [
      "Acreditamos que para alcançar bons resultados é fundamental priorizar o bem-estar do nosso time, promovendo um ambiente de trabalho diverso, inclusivo e acolhedor.",
      "Estimulamos o protagonismo de cada colaborador e investimos em iniciativas que fortalecem nossa cultura de cuidado.",
    ],
    image: { src: "/sustentabilidade/hero-responsabilidade-social.webp", alt: "[Descreva a imagem de fundo]" } as Img,
  },
  initiatives: {
    title: "Grandes iniciativas",
    paragraphs: [
      "Com o Mobyliza, buscamos transformar realidades nas comunidades onde estamos presentes.Investimos recursos, tempo e conhecimento em projetos e organizações que promovem  assistência, capacitação e oportunidades para pessoas em situação de vulnerabilidade social.",
      "Por meio de vagas afirmativas, ações de diversidade e bem-estar, e do nosso programa devoluntariado corporativo Mobyliza, temos ampliado nosso impacto positivo também fora daempresa.",
      "Em parceria com a CEPAC, atuamos junto à comunidade de Barueri, apoiando jovens e adolescentes em situação de vulnerabilidade.",
    ],
    // Fotos em mosaico. Informe a largura e a altura reais de cada arquivo para não distorcer.
    gallery: [
      { src: "/sustentabilidade/voluntariado-equipe-projeto-social.webp", alt: "[Descreva a foto]", w: 900, h: 600 },
      { src: "/sustentabilidade/treinamento-corporativo.webp", alt: "[Descreva a foto]", w: 900, h: 1122 },
      { src: "/sustentabilidade/voluntariado-atividade-criancas.webp", alt: "[Descreva a foto]", w: 900, h: 675 },
      { src: "/sustentabilidade/integracao-pessoas-no-auditorio.webp", alt: "[Descreva a foto]", w: 900, h: 507 },
      { src: "/sustentabilidade/visita-tecnica-centro-logistico.webp", alt: "[Descreva a foto]", w: 971, h: 624 },
      { src: "/sustentabilidade/voluntarios-organizacao-doacoes.webp", alt: "[Descreva a foto]", w: 900, h: 675 },
      { src: "/sustentabilidade/visita-armazem-logistico.webp", alt: "[Descreva a foto]", w: 900, h: 675 },
    ] as { src: string | null; alt: string; w: number; h: number }[],
  },
  program: {
    title: "Mobyliza",
    paragraphs: [
      "Por meio do nosso programa de voluntariado corporativo Mobyliza, buscamos apoiar as comunidades onde atuamos, retribuindo à sociedade por meio de ações solidárias, arrecadações e iniciativas que promovem o bem-estar coletivo.",
      "Doamos recursos, tempo e conhecimento a projetos e organizações que oferecem assistência e oportunidades para populações em situação de vulnerabilidade social, com o objetivo de gerar um impacto positivo na sociedade.",
    ],
    image: { src: "/sustentabilidade/mobyliza.webp", alt: "[Descreva a foto]" } as Img,
  },
};
