// Conteúdo das três páginas de solução. Troque os textos entre [colchetes] pelos reais.
// Imagens: salve em public/solucoes/ e informe o caminho (ex.: "/solucoes/laboratorio.webp").
// Enquanto o campo for null, a página mostra um bloco de cor no lugar da foto.

type Img = { src: string | null; alt: string };
const photo = (alt = "[Descreva a foto]"): Img => ({ src: null, alt });

export type SolutionDetailData = {
  slug: string;
  name: string;
  meta: { title: string; description: string };
  hero: { title: string; text: string; image: Img; accent?: string };
  features: { title: string; icon?: string | null; text: string }[];
  detailsTitle?: string;
  details: { title: string; text: string; icon?: string | null; image: Img; compareImage?: Img }[];
  highlight?: { title: string; text: string; cta: string; image: Img }; // bloco de destaque (ex.: aplicativo)
  showCoverage?: boolean; // mostra o mapa de cobertura
  benefitsTitle: string;
  benefits: { title: string; icon?: string | null; text: string }[];
};

export const solutionDetails: Record<string, SolutionDetailData> = {
  "servicos-tecnicos": {
    slug: "servicos-tecnicos",
    name: "Serviços Técnicos",
    meta: {
      title: "Serviços Técnicos",
      description: "[Resumo da solução em até 160 caracteres, para buscadores e redes sociais.]",
    },
    hero: {
            title: "**Laboratórios especializados:** valor, performance e vida útil para seus equipamentos",
            text: "Tecnologia e expertise que revitalizam seus equipamentos, aumentam performance, recuperam aparência e transformam custo em investimento duradouro.",
            image: { src: "/solucoes/hero-servicos-tecnicos.webp", alt: "Técnico manipulando equipamentos em um laboratório" },
          },
    features: [
      { title: "Book Técnico", icon: "/solucoes/book-tecnico.svg", text: "Criamos um guia visual padrão para garantir que a execução dos serviços estéticos siga a qualidade aprovada pelo cliente." },
      { title: "Análise e Procedimentos Estéticos", icon: "/solucoes/analise.svg", text: "Fazemos a verificação estética dos equipamentos, classificando-os de acordo com critérios pré-definidos." },
      { title: "Atualização de Software e Configuração", icon: "/solucoes/atualizacao.svg", text: "Verificamos e atualizamos a versão de software dos equipamentos, garantindo segurança e performance." },
      { title: "Teste Funcional", icon: "/solucoes/teste-funcional.svg", text: "Conduzimos uma triagem completa para verificação de falhas funcionais em lotes de equipamentos." },
    ],
    detailsTitle: "Serviços técnicos customizáveis\npara seus aparelhos eletrônicos",
    details: [
  {
    title: "Reparo Técnico Especializado",
    text: "Realizamos o diagnóstico e a manutenção corretiva e preventiva de falhas de hardware e software. O serviço inclui a substituição de componentes defeituosos, limpeza, testes de funcionalidade e atualizações, atuando em múltiplos níveis, de reparos rápidos a reparos de telas.",
    icon: "/solucoes/reparo-tecnico.svg",
    image: { src: "/solucoes/mobyan_reparo-tecnicos-page.jpg", alt: "[Descreva a foto]" },
  },
  {
    title: "Pintura e Tampografia de Devices",
    text: "Revitalizamos a aparência dos seus equipamentos com pintura e gravação de logotipos (tampografia). O processo inclui polimento e envelopamento do aparelho, com pintura customizada de acordo com o Pantone desejado pelo cliente, resultando em um produto com aspecto de novo.",
    icon: "/solucoes/pintura-tampografia.svg",
    image: { src: "/solucoes/Rosa.webp", alt: "Equipamentos na cor rosa" },
    compareImage: { src: "/solucoes/Azul.webp", alt: "Equipamentos na cor azul" },
  },
],
    benefitsTitle: "Transformamos sua escolha em\nresultados reais",
    benefits: [
      { title: "Diagnósticos mais precisos", icon: "/solucoes/diagnostico.svg", text: "Tenha a segurança de que seus equipamentos e componentes são testados com tecnologia de ponta, garantindo a qualidade do serviço."},
      { title: "Aumento do ROI dos Ativos", icon: "/solucoes/ROI.svg", text: "Maximize a vida útil dos seus equipamentos com reparos especializados e reduza a necessidade de compra de novos devices." },
      { title: "Consistência e Padrão de Qualidade", icon: "/solucoes/padrao-qualidade.svg", text: "Garanta que todos os seus equipamentos em campo tenham a mesma performance, versão de software e identidade visual." },
      { title: "Processos Auditáveis", icon: "/solucoes/auditoria.svg", text: "Receba relatórios detalhados de diagnóstico, peças utilizadas e testes de funcionalidade para cada serviço realizado. carbono de Escopo 1." },
    ],
  },

  "gestao-e-distribuicao": {
    slug: "gestao-e-distribuicao",
    name: "Gestão e Distribuição",
    meta: {
      title: "Gestão e Distribuição",
      description: "[Resumo da solução em até 160 caracteres, para buscadores e redes sociais.]",
    },
    hero: {
      title: "**Logística inteligente:** controle, visibilidade e eficiência para sua distribuição",
      text: "Visibilidade total, controle de inventário e rotas inteligentes que reduzem custos, garantem prazos e impulsionam o crescimento do seu negócio.",
      image: { src: "/solucoes/hero-gestao-e-distribuicao.webp", alt: "Gestão e Distribuição" },
      accent: "#1BB3BC",
    },
    features: [
      { title: "Posto Avançado e Posto Dedicado", icon: "/solucoes/posto-avancado.svg", text: "Nossas unidades estratégicas aproximam seu estoque do cliente final, reduzindo o tempo e o custo do last mile. Para operações de maior volume, o posto dedicado garante equipe e escopo exclusivos." },
      { title: "Desenvolvimento e Tecnologia aplicada", icon: "/solucoes/desenvolvimento-inteligencia-aplicada.svg", text: "Desenvolvemos sistemas, dashboards e integrações customizadas para acelerar a troca de informações. Usando metodologias ágeis, criamos soluções que entregam inteligência e otimizam seu atendimento." },
      { title: "Montagem de Kit", icon: "/solucoes/montagem-kits.svg", text: "Realizamos o recebimento de itens diversos e a montagem de um kit final, pronto para expedição. O serviço inclui controle de qualidade amostral e pode ser customizado com diferentes componentes e embalagens." },
      { title: "Venda de devices", icon: "/solucoes/devices.svg", text: "Oferecemos gestão integrada de pedidos via portal B2B, cobrindo o processo de ponta a ponta, da validação à ativação, com pacotes e configurações customizadas para o seu negócio." },
    ],
    // detailsTitle: "Controle e rastreamento de equipamentos",
    details: [
      { title: "Controle e rastreamento de equipamentos",
        text: "Nossa plataforma integrada permite o rastreamento e controle em tempo real de todos os seus aparelhos eletrônicos. Por meio de um dashboard completo, você tem acesso a alertas, histórico e auditoria de todas as movimentações.",
        icon: "/solucoes/rastreabilidade.svg",
        image: { src: "/solucoes/mulher-bipando-cartao-de-entrada.webp", alt: "Controle e Rastreamento de Equipamentos" } },
    ],
    benefitsTitle: "Transformamos sua escolha em resultados reais",
    benefits: [
      { title: "Velocidade incomparável", icon: "/solucoes/velocidade.svg", text: "Surpreenda seus clientes com entregas no mesmo dia (D0), uma capacidade viabilizada por nossa malha de postos avançados." },
      { title: "Visibilidade e Controle absoluto", icon: "/solucoes/visibilidade.svg", text: "Saiba onde está cada ativo em tempo real com dashboards intuitivos e relatórios precisos." },
      { title: "Redução de Custos Logísticos", icon: "/solucoes/reducao.svg", text: "Diminua os custos com frete e aumente a eficiência ao posicionar seu estoque estrategicamente mais perto de seus clientes." },
      { title: "Soluções sob medida", icon: "/solucoes/sob-medida.svg", text: "Conte com nosso time de desenvolvimento para criar integrações e dashboards que atendam às regras de negócio específicas da sua operação." },
    ],
  },

  "atendimento-especializado": {
    slug: "atendimento-especializado",
    name: "Atendimento Especializado",
    meta: {
      title: "Atendimento Especializado",
      description: "[Resumo da solução em até 160 caracteres, para buscadores e redes sociais.]",
    },
    hero: {
      title: "Sua marca em campo: agilidade, qualidade e **cobertura nacional**",
      text: "Com +1.3k técnicos e centenas de postos avançados, garantimos eficiência, agilidade e qualidade onde você precisar.",
      image: { src: "/solucoes/hero-atendimento-especializado.webp", alt: "Atendimento Especializado" },
      accent: "#56BD6E",
    },
    features: [
      { title: "Instalação com Ativação", icon: "/solucoes/instalacao-ativacao.svg", text: "Realizamos a entrega, instalação e validação funcional de equipamentos, com suporte inicial para garantir uma primeira experiência bem-sucedida." },
      { title: "Pesquisas de Campo", icon: "/solucoes/posto-avancado.svg", text: "Nossas equipes são treinadas para executar pesquisas e coletar dados estratégicos diretamente no ponto de serviço." },
      { title: "Manutenção e reparo em visita", icon: "/solucoes/manutencao-troca-em-visita.svg", text: "Em caso de falha, realizamos a troca do equipamento em uma única visita técnica presencial." },
      { title: "Atendimento Emergencial", icon: "/solucoes/atendimento-emergencial.svg", text: "Oferecemos suporte técnico prioritário para falhas críticas, com equipes de prontidão mobilizadas rapidamente." },
    ],
    detailsTitle: "Atendimento especializado para seus equipamentos",
    details: [
      { title: "Entregas agendadas e expressas",
        text: "Oferecemos duas modalidades de frete de alta performance: a Expressa, para entregas rápidas e priorizadas, e a Agendada, um serviço dedicado com dia e hora marcados. Ambas contam com roteirização dinâmica, rastreamento GPS e comunicação automática com o cliente.",
        icon: "/solucoes/reparo-tecnico.svg",
        image: { src: "/solucoes/mapa-entrega.webp", alt: "Entregas Agendadas e Expressas" } },
      
        { title: "Retirada e Logística Reversa",
        text: "Coordenamos a retirada de equipamentos desativados, substituídos ou com defeito. O processo inclui agendamento, coleta, transporte seguro e o destino adequado (reparo, descarte ou reintegração ao estoque), com rastreamento e atualização de inventário em tempo real.",
        icon: "/solucoes/logistica-reversa.svg",
        image: { src: "/solucoes/mobyan_retirada-logistica-reversa.webp", alt: "Retirada e Logística Reversa" } },
    ],
    highlight: {
      title: "MobyApp",
      text: "Através do nosso aplicativo MobyApp, sua empresa acompanha cada etapa do atendimento em tempo real, enquanto nossa torre de monitoramento dá suporte proativo aos técnicos.",
      cta: "Quero receber um contato",
      image: { src: "/solucoes/mobyapp.webp", alt: "MobyApp" },
    },
    showCoverage: true,
    benefitsTitle: "Transformamos sua escolha em resultados reais",
    benefits: [
      { title: "Máxima eficiência em campo", icon: "/solucoes/campo.svg", text: "Aumente a taxa de resolução na primeira visita e reduza as tentativas de entrega falhas com o suporte da nossa torre de monitoramento." },
      { title: "Transparência e controle para seu cliente", icon: "/solucoes/conexao-app.svg", text: "Ofereça rastreabilidade em tempo real de cada visita ou entrega através do MobyApp." },
      { title: "Controle total da logística reversa", icon: "/solucoes/rotas.svg", text: "Tenha visibilidade completa da coleta, transporte e destino de cada equipamento retirado." },
      { title: "Continuidade da Operação", icon: "/solucoes/operacao.svg", text: "Minimize o tempo de inatividade de seus clientes com manutenções rápidas e atendimento prioritário para falhas críticas." },
    ],
  },
};

// Imagem usada no card "Conheça outras soluções" de cada solução
export const cardImages: Record<string, Img> = {
  "servicos-tecnicos": { src: "/solucoes/mobyan_reparo-tecnicos-page.jpg", alt: "Serviços Técnicos" },
  "gestao-e-distribuicao": { src: "/solucoes/gestao-e-distribuicao.webp", alt: "Gestão e Distribuição" },
  "atendimento-especializado": { src: "/solucoes/atendimento-especializado-page.png", alt: "Atendimento Especializado" },
};
