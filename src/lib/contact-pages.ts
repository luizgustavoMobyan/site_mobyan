// Conteúdo das páginas Contato, Parcerias e Programa de Indicação.
// Troque os textos entre [colchetes] pelos reais.
// Imagens: salve em public/contato/ e informe o caminho (ex.: "/contato/parceria.webp").
// Enquanto uma imagem for null, a página mostra um bloco de cor no lugar dela.

type Img = { src: string | null; alt: string; ratio?: string; position?: string };

/* ------------------------------------------------------------------ */
/* Contato                                                             */
/* ------------------------------------------------------------------ */
export const contactPage = {
  meta: { title: "Contato", description: "[Resumo da página em até 160 caracteres.]" },
  title: "Envie sua mensagem",
  intro: [null],
  channels: {
    email: { label: "Fale com a gente por e-mail", address: "comercial@mobyan.com.br" }, // troque pelo e-mail real
    whatsapp: { label: "Fale com a gente", text: "Clique e chame no WhatsApp" }, // o número vem de site.ts
    linkedin: { label: "Conecte-se com a gente", text: "Acompanhe nosso perfil no LinkedIn" }, // o link vem de site.ts
  },
  form: {
    title: [null],
    text: "[Avise que um executivo comercial entrará em contato para agendar uma conversa.]",
  },
  growTitle: "Vamos crescer juntos!",
  growIntro: "Nossa missão é movimentar o mercado através de conexões valiosas. Faça parte do nosso ecossistema e vamos juntos criar novas oportunidades e impulsionar resultados.",
  cards: [
    {
      title: "Seja nosso parceiro",
      text: "Se você possui uma base, rede ou centro logístico, pode transformar isso em novas oportunidades. Vamos conectar nossas forças para ampliar o alcance e gerar resultados.",
      cta: { label: "Seja um parceiro", href: "/parcerias" },
      image: { src: "/contato/homem-descarregando.webp", alt: "[Descreva a foto]" } as Img,
    },
    {
      title: "Programa de indicação",
      text: "Sua indicação pode ser o que falta para movimentar o negócio de um contato. Conecte empresas que precisam de nossas soluções à nossa equipe.",
      cta: { label: "Quero indicar", href: "/programa-de-indicacao" },
      image: { src: "/contato/bn-programa-indicacao.png", alt: "[Descreva a foto]" } as Img,
    },
  ],
  center: {
    title: "Centro operacional",
    city: "Barueri - SP",
    address: "Alameda Caiapós, 243, 06460-110, Tamboré - Barueri - SP",
    cnpj: "CNPJ: 04.184.712/0002-40",
  },
};

/* ------------------------------------------------------------------ */
/* Parcerias                                                           */
/* ------------------------------------------------------------------ */
export const partnersPage = {
  meta: { title: "Parcerias", description: "[Resumo da página em até 160 caracteres.]" },
  banner: {
    title: "Seja nosso parceiro e amplie suas oportunidades",
    paragraphs: [
      "Junte-se à Mobyan e ofereça soluções inovadoras para seus clientes. Preencha o formulário abaixo e descubra como podemos crescer juntos!",
      
    ],
    image: { src: "/contato/hero-parcerias-tst.png", alt: "[Descreva a imagem de fundo]" } as Img,
    cta: "Quero ser parceiro",
  },
  benefitsTitle: "Por que se tornar parceiro da Mobyan",
  benefits: [
    { title: "Crescimento conjunto", icon: "/contato/growth.svg", text: "Cada parceria é uma oportunidade de expandir seu negócio e oferecer mais valor aos seus clientes." },
    { title: "Máxima eficiência em campo", icon: "/contato/eficiencia-em -campo.svg", text: "Resolva mais na primeira visita e reduza entregas mal-sucedidas com o suporte inteligente da nossa torre de monitoramento." },
    { title: "Continuidade da Operação", icon: "/contato/continuidade.svg", text: "Minimize o tempo de inatividade de seus clientes com manutenções rápidas e atendimento prioritário para falhas críticas." },
    { title: "Controle total da logística reversa", icon: "/contato/logistica-completa.svg", text: "Tenha visibilidade completa da coleta, transporte e destino de cada equipamento retirado." },
  ],
  form: {
    title: "Vamos construir parcerias que transformam?",
    text: "Encaminhe um formulário a nossa equipe para saiber mais.",
    // Opções do campo "Qual parceria gostaria de propor?"
    options: ["Base", "Apoio em reparos técnicos", "Operação last mile", "Operação middle mile", "Armazenagem / estoque", "Outro"],
  },
  referral: {
    title: "Indique um parceiro",
    cta: "Programa de Indicação",
    href: "/programa-de-indicacao",
    image: { src: "/contato/bn-programa-indicacao.png", alt: "[Descreva a imagem]" , position: "object-[50%_10%]" } as Img,
  },
};

/* ------------------------------------------------------------------ */
/* Programa de Indicação                                               */
/* ------------------------------------------------------------------ */
export const referralPage = {
  meta: { title: "Programa de Indicação", description: "[Resumo da página em até 160 caracteres.]" },
  banner: {
    title: "Indique e faça a diferença",
    paragraphs: [
      "Você conhece empresas ou profissionais que poderiam se beneficiar da Mobyan? Ao indicar alguém, você cria oportunidades reais para sua rede e ainda recebe reconhecimento pelos seus esforços.",
      "É simples, rápido e traz resultados para todos.",
    ],
    image: { src: "/contato/programa-indicacao-tst.png", alt: "[Descreva a imagem de fundo]" } as Img,
    cta: "Indicar agora",
  },
  benefitsTitle: "Indique um negócio para as soluções da Mobyan",
  benefits: [
    { title: "Crescimento conjunto", icon: "/contato/growth.svg", text: "Cada parceria é uma oportunidade de expandir seu negócio e oferecer mais valor aos seus clientes." },
    { title: "Máxima eficiência em campo", icon: "/contato/eficiencia-em -campo.svg", text: "Resolva mais na primeira visita e reduza entregas mal-sucedidas com o suporte inteligente da nossa torre de monitoramento." },
    { title: "Continuidade da Operação", icon: "/contato/continuidade.svg", text: "Minimize o tempo de inatividade de seus clientes com manutenções rápidas e atendimento prioritário para falhas críticas." },
    { title: "Controle total da logística reversa", icon: "/contato/logistica-completa.svg", text: "Tenha visibilidade completa da coleta, transporte e destino de cada equipamento retirado." },
  ],
  form: {
    title: "Indique alguém que pode se beneficiar das nossas soluções",
    text: "Encaminhe um formulário a nossa equipe comercial e um de nossos executivos entrará em contato com a pessoa indicada.",
  },
};
