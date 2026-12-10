// Conteúdo da página "Solicitação de direitos do titular" (formulário da LGPD).
// Troque os textos entre [colchetes] pelos reais e peça ao encarregado de dados (DPO) para revisá-los.

export const dsrPage = {
  meta: {
    title: "Solicitação de direitos do titular",
    description: "Canal para o titular exercer os direitos previstos na LGPD sobre seus dados pessoais.",
  },
  title: "Solicitação de direitos do titular de dados",
  intro:
    "Segundo a Lei Geral de Proteção de Dados Pessoais - LGPD - a Mobyan disponibilizou o formulário abaixo para que você possa exercer os seus direitos e solicitar à Mobyan a forma de como seus dados pessoais devem ser tratados.",

  steps: [
    { title: "Envie a solicitação", text: "Preencha o formulário com seus dados e informe o que você precisa." },
    { title: "Confirmamos sua identidade", text: "Todos os dados e informações são tratados com confidencialidade e utilizados apenas para os fins autorizados." },
    { title: "Respondemos no prazo", text: "Solicitações podem levar até 15 dias para serem atendidas. Em casos complexos, você será informado sobre o andamento." },
  ],
  note: "Aviso: os dados enviados neste formulário são usados apenas para atender à solicitação.",

  // Tipos de solicitação (direitos do art. 18 da LGPD). Remova ou renomeie conforme a política da empresa.
  requestTypes: [
    "Confirmação da existência de tratamento",
    "Acesso aos dados",
    "Correção de dados incompletos, inexatos ou desatualizados",
    "Anonimização, bloqueio ou eliminação de dados",
    "Portabilidade dos dados",
    "Eliminação dos dados tratados com consentimento",
    "Informação sobre compartilhamento de dados",
    "Revogação do consentimento",
    "Oposição ao tratamento",
    "Outro",
  ],
  holders: ["Sou o titular dos dados", "Sou representante do titular"],
  relations: ["Cliente", "Colaborador ou candidato", "Parceiro ou fornecedor", "Visitante do site", "Outro"],

  success: {
    title: "Solicitação recebida!",
    text: "[Informe o prazo de resposta e que o retorno será enviado ao e-mail informado.]",
  },
};
