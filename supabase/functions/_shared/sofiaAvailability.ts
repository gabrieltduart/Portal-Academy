export function sofiaAvailability(reason: number): string {
  if (reason === 402) return "O OnSpace AI retornou erro 402 (pagamento necessário). A IA generativa permanece indisponível; para verificar a liberação, contate contact@onspace.ai.";
  if (reason === 429) return "O OnSpace AI atingiu o limite de solicitações. Esta consulta usa o modo básico, sem IA generativa.";
  return "O OnSpace AI não está disponível para esta consulta. Esta resposta usa o modo básico, sem IA generativa.";
}
