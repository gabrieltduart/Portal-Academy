interface Input { question: string; history?: { role: "user" | "assistant"; content: string }[] }
const LIMIT = "Ainda não tenho um boletim vinculado a esta conversa. Não posso informar notas, faltas, tarefas ou provas sem os registros cadastrados pela escola.";
export function generalBasicReply({ question }: Input): string {
  const text = question.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  let reply: string;
  if (/\b(ola|oi|bom dia|boa tarde|boa noite)\b/.test(text)) {
    reply = "Olá! Sou a Sofia, assistente virtual deste portal escolar. Posso orientar sobre organização dos estudos, apoio em casa e o funcionamento do portal. Como posso ajudar?";
  } else if (/senha|login|entrar|cadastro|conta/.test(text)) {
    reply = "Para entrar, use o e-mail e a senha cadastrados. Se precisar trocar a senha, use ‘Esqueci minha senha’ na entrada. Nunca envie senhas ou códigos na conversa. O vínculo com o aluno deve ser cadastrado pela escola.";
  } else if (/vincul|cadastrar.*aluno|adicionar.*(aluno|filho)|nao.*(aparece|dados|boletim)/.test(text)) {
    reply = `${LIMIT}\n\nSolicite à secretaria que vincule sua conta ao aluno e cadastre o período letivo. Não consigo criar esse vínculo ou alterar registros pela conversa.`;
  } else if (/ajud|estud|rotina|dific|matematica|tecnologia|robotica|leitura/.test(text) && !/qual.*nota|quant.*falt|proxim.*prova/.test(text)) {
    reply = "Para apoiar os estudos em casa:\n\n• Combine um horário curto e regular, com pausas.\n• Peça ao aluno que explique o que aprendeu e identifique uma dúvida.\n• Retomem um exercício por vez e registrem dúvidas para o professor.\n\nEssas são orientações gerais, não uma avaliação do seu filho. Para dificuldades persistentes, procure o professor ou a coordenação.";
  } else if (/nota|falt|frequen|presen|prova|tarefa|boletim|resumo|desempenho|engajamento/.test(text)) {
    reply = `${LIMIT}\n\nPeça à secretaria para cadastrar o aluno, o vínculo com sua conta e os registros do período. Enquanto isso, posso oferecer orientações gerais de estudo.`;
  } else if (/obrigad|valeu/.test(text)) {
    reply = "Disponha. Posso ajudar com a organização dos estudos, apoio em casa ou acesso aos registros escolares.";
  } else {
    reply = "Posso ajudar com orientações escolares gerais e explicar o portal. No modo básico, não consigo interpretar livremente todas as perguntas. Você pode perguntar ‘Como organizar uma rotina de estudos?’ ou ‘Como vincular meu filho à conta?’. Para notas e avaliações individuais, preciso dos registros cadastrados pela escola.";
  }
  return `${reply}\n\nResposta automática em modo básico, sem IA generativa.`;
}
