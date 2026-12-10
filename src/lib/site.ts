// Todo o conteúdo editável do site fica aqui. Troque os textos e números pelos reais.
export const site = {
  name: "Mobyan",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.mobyan.com.br",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP ?? "5511900000000",
  tagline: "Soluções logísticas e gestão de equipamentos com cobertura nacional",
  description:
    "Logística, manutenção de dispositivos e gestão de ativos de ponta a ponta, com presença em todo o Brasil.",
  social: { linkedin: "https://www.linkedin.com/company/mobyan", youtube: "https://www.youtube.com/@mobyan-comunicacao", whatsapp: "#" },
};

export type Solution = {
  slug: string; title: string; summary: string; items: string[]; intro: string;
  image: string; imageAlt: string;
};

export const solutions: Solution[] = [
  {
    slug: "servicos-tecnicos",
    title: "Serviços Técnicos",
    summary: "Do reparo em laboratório ao equipamento pronto para uso.",
    intro: "[Texto de apresentação da solução. Explique o problema do cliente e como vocês resolvem.]",
    items: ["Reparo técnico especializado", "Book técnico", "Análise e procedimentos estéticos", "Atualização de software e configuração", "Teste funcional", "Pintura e tampografia"],
    image: "/solucoes/servicos-tecnicos.webp",
    imageAlt: "Serviços Técnicos",
  },
  {
    slug: "gestao-e-distribuicao",
    title: "Gestão e Distribuição",
    summary: "Controle de estoque e entrega em todo o território nacional.",
    intro: "[Texto de apresentação da solução.]",
    items: ["Controle e rastreamento de ativos", "Postos e estoque avançados", "Montagem de kit", "Desenvolvimento e tecnologia aplicada", "Venda de devices"],
    image: "/solucoes/gestao-e-distribuicao.webp",
    imageAlt: "Gestão e Distribuição",
  },
  {
    slug: "atendimento-especializado",
    title: "Atendimento Especializado",
    summary: "Técnicos em campo para instalar, trocar e recolher.",
    intro: "[Texto de apresentação da solução.]",
    items: ["Instalação com ativação", "Retirada e logística reversa", "Manutenção e reparo em visita", "Atendimento emergencial", "Entregas agendadas e expressas", "Pesquisa de campo"],
    image: "/solucoes/atendimento-especializado.webp",
    imageAlt: "Atendimento Especializado",
  },
];

export const nav = [
  //{ label: "Início", href: "/" },
  { label: "Quem somos", href: "/quem-somos" },
  { label: "Soluções", href: "/solucoes", children: solutions.map((s) => ({ label: s.title, href: `/solucoes/${s.slug}` })) },
  {
    label: "Sustentabilidade", href: "/sustentabilidade",
      children: [
    { label: "Relatórios e políticas", href: "/sustentabilidade/relatorios-e-politicas" },
    { label: "Gestão de emissões (GEE)", href: "/sustentabilidade/gestao-gee" },
    { label: "Responsabilidade social", href: "/sustentabilidade/responsabilidade-social" },
    ],
  },
  //{ label: "Blog", href: "/blog" },
  { label: "Contato", href: "/contato" },
];

export const stats = [
  { value: "+6.2M", label: "Itens movimentados/ano" },
  { value: "+320", label: "Pontos de distribuição" },
  { value: "+3.4M", label: "Itens entregues/ano" },
];

export const coverage = [
  { value: "+1.3k", label: "Técnicos especializados", x: "20%", y: "74%" },
  { value: "+1,3M", label: "Equipamentos\ninspecionados/ano", x: "3%", y: "13%" },
  { value: "265", label: "Postos avançados", x: "58%", y: "75%" },
  { value: "264", label: "Parceiros de\ntransporte logísticos", x: "71.5%", y: "38%" },
  { value: "+2,4M", label: "Atendimentos/ano", x: "72%", y: "3.5%" },
];

export const differentials = [
  { title: "Capilaridade nacional", icon: "/icones/capilaridade-nacional.svg", text: "Presença estratégica para atender sua demanda em todo o Brasil, com flexibilidade ao tamanho da sua operação." },
  { title: "Segurança de ponta a ponta", icon: "/icones/seguranca-ponta-a-ponta.svg", text: "Rede logística avançada e sistemas proprietários projetados para eficiência e confiabilidade ideais." },
  { title: "Excelência no atendimento", icon: "/icones/excelencia-atendimento.svg", text: "Um time dedicado a entender e otimizar os resultados da sua operação." },
  { title: "Expertise em devices", icon: "/icones/expertise-devices.svg", text: "São mais de 20 anos de expertise em equipamentos para setores como Meios de Pagamento e Telecomunicações." },
  { title: "Compromisso ESG", icon: "/icones/compromisso-esg.svg", text: "Integramos práticas sustentáveis em nossa cadeia de valor para uma operação mais sustentável e de impacto positivo." },
  { title: "Tecnologia e dados", icon: "/icones/tecnologia-dados.svg", text: "Contamos com um time dedicado a entender sua necessidade e otimizar os resultados da sua operação." },
];

export const clients = [
  { name: "Cliente 1", logo: "/clientes/getnet_1.webp" },
  { name: "Cliente 2", logo: "/clientes/c6-bank_2.webp" },
  { name: "Cliente 3", logo: "/clientes/zig-pay_3.webp" },
  { name: "Cliente 4", logo: "/clientes/punto_4.webp" },
  { name: "Cliente 5", logo: "/clientes/simpress_5.webp" },
  { name: "Cliente 6", logo: "/clientes/sem-parar_6.webp" },
  { name: "Cliente 7", logo: "/clientes/RV-digital_7.webp" },
];

export const posts = [
  { slug: "artigo-1", title: "Título do artigo 1", excerpt: "Resumo curto do artigo, em até duas linhas.", date: "2026-10-01", read: "2 min" },
  { slug: "artigo-2", title: "Título do artigo 2", excerpt: "Resumo curto do artigo, em até duas linhas.", date: "2026-09-15", read: "3 min" },
  { slug: "artigo-3", title: "Título do artigo 3", excerpt: "Resumo curto do artigo, em até duas linhas.", date: "2026-09-02", read: "2 min" },
];

export const whatsappLink = (text = "Olá, vim do site e gostaria de mais informações sobre as soluções.") =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
