// Conteúdo da Política de Privacidade.
//
// IMPORTANTE: este arquivo traz só a ESTRUTURA. O texto jurídico deve ser escrito para a sua empresa
// e revisado por um advogado ou pelo encarregado de dados (DPO), com base na LGPD (Lei 13.709/2018).
// Descreva apenas o que o site realmente faz: os dados que coleta, para quê usa e com quem compartilha.
// Troque tudo que está entre [colchetes]. Cada "id" vira o link do sumário (âncora).

export type Block =
  | { type: "p"; text: string }                                        // parágrafo
  | { type: "h"; text: string }                                        // subtítulo (ex.: "1.1. ...")
  | { type: "list"; items: string[] }                                  // lista com marcadores
  | { type: "link"; before: string; label: string; href: string; after?: string }; // parágrafo com um link

export type PolicySection = { id: string; title: string; blocks: Block[] };

export const privacyPolicy = {
  meta: {
    title: "Política de Privacidade",
    description: "[Resumo em até 160 caracteres: como a empresa trata os dados pessoais dos visitantes.]",
  },
  title: "Política de Privacidade",
  updatedAt: "24/11/2026", // atualize sempre que o texto mudar
  intro:
    "Esta Política de Privacidade descreve como a Mobyan coleta, utiliza, compartilha e protege as informações dos usuários. Ao acessar e utilizar nossos serviços, você concorda com os termos descritos a seguir.",

  sections: [
    {
      id: "controlador",
      title: "Quem somos e como falar com a gente",
      blocks: [
        // Sugestão: a LGPD pede a identificação do controlador e do canal do encarregado de dados.
        { type: "p", text: "Razão Social: Mobyan Paytec Tecnologia em Pagamentos LTDA" },
        { type: "p", text: "CNPJ: 04.184.712/0002-40" },
        { type: "p", text: "Endereço: Alameda Caiapós, 243, 06460-110, Tamboré - Barueri - SP" },
        { type: "link",
          before: "Para tratamentos de dados ",
          label: "clique aqui",
          href: "/direitos-do-titular",
          after: " para solicitação.", },
      ],
    },
    {
      id: "informacoes-coletadas",
      title: "Informações coletadas",
      blocks: [
        { type: "p", text: "Para que você navegue em nosso portal, coletamos os seguintes tipos de informações:" },
        { type: "h", text: "1.1. Informações fornecidas por você" },
        { type: "list", items: [
          "Pessoa Física: Nome, CPF, Telefone, E-mail e Endereço.",
          "Pessoa Jurídica: Razão Social, CNPJ, Inscrição Estadual, E-mail e Endereço.",
          "Informações de autenticação: e-mail e telefone de uso pessoal, para garantir um ambiente seguro.",
        ] },
        { type: "h", text: "1.2. Informações geradas automaticamente" },
        { type: "list", items: [
          "Registros de acesso: endereço IP, data e hora de acesso, conforme Lei 12.965/2014.",
          "Comunicações com a Mobyan: metadados (data, IP, hora) e conteúdo das mensagens enviadas.",
          "Cookies e tecnologias semelhantes: arquivos de texto que armazenam preferências e personalizam sua navegação.",
        ] },
      ],
    },
    {
      id: "como-usamos",
      title: "Como usamos seus dados",
      blocks: [
        { type: "p", text: "Todos os dados e informações são tratados com confidencialidade e utilizados apenas para os fins autorizados." },
        { type: "h", text: "2.1. Usos autorizados" },
        { type: "list", items: [
          "Cumprir obrigações legais.",
          "Enviar mensagens, notificações e atualizações sobre serviços, produtos e eventos.",
          "Prevenir fraudes, spam e incidentes de segurança.",
          "Verificar ou autenticar informações fornecidas por você.",
          "Atender a finalidades autorizadas no momento da coleta.",
        ] },
        { type: "h", text: "2.2. Exclusão dos dados" },
        { type: "p", text: "Os dados serão excluídos mediante sua solicitação ou quando deixarem de ser necessários, salvo em casos de obrigação legal de retenção ou preservação de direitos da Mobyan." },
      ],
    },
    {
      id: "compartilhamento",
      title: "Compartilhamento de dados",
      blocks: [
        { type: "list", items: [
          "Em casos de fusão, aquisição ou venda da Mobyan, seus dados podem ser incluídos como ativos da empresa.",
          "Fornecimento mediante decisão judicial, dentro do prazo legal. Este documento é regido pelas leis brasileiras. Fica eleito o Foro da Comarca de Barueri - SP como competente para resolver quaisquer questões relacionadas a esta Política, com renúncia a qualquer outro foro.",
        ] },
      ],
    },
    {
      id: "direitos",
      title: "Direitos dos titulares",
      blocks: [
        { type: "list", items: [
          "De acordo com a legislação brasileira, você possui os seguintes direitos:",
          "Acesso: saber quais dados pessoais possuímos sobre você.",
          "Retificação: corrigir dados incorretos.",
          "Exclusão: solicitar a exclusão de seus dados.",
          "Oposição: contestar o tratamento de dados em determinados contextos.",
          "Anonimização, bloqueio ou eliminação: suspender o processamento em casos específicos.",
          "Portabilidade: solicitar seus dados em formato estruturado.",
          "Revogação do consentimento: retirar autorização para o uso dos dados.",
        ] },
        {
          type: "link",
          before: "Para solicitação de direitos dos titulares dos dados, preencha o ",
          label: "formulário",
          href: "/direitos-do-titular",
          after: " de solicitação.",},
        { type: "p", text: "Solicitações podem levar até 15 dias para serem atendidas. Em casos complexos, você será informado sobre o andamento." },
      ],
    },
    {
      id: "dispositivos-moveis",
      title: "Dispositivos móveis",
      blocks: [
        // Remova a seção inteira se o site não tiver aplicativo nem acessar dados do aparelho.
        { type: "p", text: "Coleta de localização para garantir eficiência nos aplicativos e envio de notificações personalizadas." },
        { type: "p", text: "Acesso a IMEI e nome do dispositivo para prevenção de bloqueios/desbloqueios." },
        { type: "p", text: "Fotos, arquivos, documentos e contatos podem ser consultados (não armazenados), quando necessários para comprovação de serviços." },
      ],
    },
    {
      id: "protecao",
      title: "Proteção das suas informações",
      blocks: [
        { type: "list", items: [
          "Dados acessados apenas por pessoas autorizadas.",
          "Uso de criptografia sempre que possível.",
          "Servidores distribuídos em diferentes locais para garantir estabilidade e segurança.",
          "Armazenamento dos dados pelo tempo necessário às finalidades descritas nesta política.",
          "Importante: não podemos garantir que os dados estejam totalmente livres de acessos não autorizados, especialmente se houver compartilhamento indevido de credenciais.",
        ] },
        { type: "p", text: "Recomendamos manter sua senha em local seguro e nunca compartilhá-la. Em caso de uso não autorizado, comunique imediatamente a Mobyan." },
      ],
    },
    {
      id: "atualizacoes",
      title: "Atualizações da nossa política",
      blocks: [
        { type: "p", text: "A Mobyan pode atualizar esta Política de Privacidade a qualquer momento, visando oferecer mais segurança e melhorar sua experiência." },
      ],
    },
    {
      id: "legislacao",
      title: "Legislação aplicável",
      blocks: [
        { type: "p", text: "Este documento é regido pelas leis brasileiras." },
        { type: "p", text: "Fica eleito o Foro da Comarca de Barueri - SP como competente para resolver quaisquer questões relacionadas a esta Política, com renúncia a qualquer outro foro." },
      ],
    },
    {
      id: "cookies",
      title: "Uso de cookies",
      blocks: [
        { type: "p", text: "A Mobyan utiliza cookies para que os clientes tenham a melhor experiência em nosso portal. Cookies são pequenos arquivos gravados no dispositivo de acesso de usuário, enquanto este navega na internet, são armazenados em seu navegador e ajudam a armazenar suas preferências e a personalizar seu acesso. Desta forma, a Mobyan pode utilizar os cookies e coletar, tratar, armazenar e/ou compartilhar (com as empresas coligadas e outros parceiros) informações de sua navegação, para os seguintes fins:" },
        { type: "list", items: [
          "Permitir que a navegação seja mais eficiente e rápida;",
          "Aperfeiçoar sua usabilidade, experiência e interatividade na utilização dos nossos portais, sites, aplicativos, e-mails e durante a sua navegação na internet;",
          "Fazer ofertas e/ou te dar informações mais assertivas e relevantes às suas necessidades e interesses;",
          "Buscar maior eficiência em relação à frequência e continuidade da nossa comunicação;",
          "Responder suas dúvidas e solicitações;",
          "Realizar pesquisas de comunicação e marketing de relacionamento, para melhorar nossos produtos e serviços, bem como apuração de estatísticas em geral.",
        ] },
        { type: "p", text: "Importante lembrar que os clientes podem, a qualquer momento, ativar em seu navegador mecanismos para informá-lo quando os cookies estiverem acionados ou, ainda, impedir que sejam ativados. Você pode desativar os cookies não-essenciais para a utilização dos Serviços através das preferências do seu navegador. Sem eles, sua navegação pode se tornar limitada e algumas funcionalidades dos sites podem ficar comprometidas. Veja as definições sobre cookies em cada um dos navegadores:" },
        { type: "p", text: "Internet Explorer / Firefox / Google Chrome / Safari / Microsoft Edge" },
      ],
    },
  ] as PolicySection[],
};
