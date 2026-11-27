# Exemplos acadêmicos fictícios

O painel do responsável abre com Alex (aluno fictício), sem exigir cadastro de alunos. A antiga opção Cadastrar registros não aparece na navegação e `?view=records` apresenta o acompanhamento escolar, sem formulário de cadastro.

## Conteúdo

- Oito matérias, com destaque para Tecnologia e Robótica, notas fictícias, comparação anterior e observações explicitamente simuladas.
- Tarefas e provas de exemplo, com situações pendente, entregue e avaliada.
- Dezesseis registros fictícios de aulas, dos quais quinze indicam presença; a presença simulada é 93,8%.
- A média simples das oito notas fictícias é 8,3; não há pesos nem aprovação oficial.
- Recortes de novembro e do quarto trimestre de 2026, com os mesmos exemplos de novembro e aviso de cobertura parcial.

## Separação dos dados

Os exemplos estão exclusivamente em `src/constants/academicExamples.ts`, com `source: demonstration`. Não são gravados em tabelas, não criam alunos no banco e não alteram dados existentes. Consultas de períodos e jornada estão desabilitadas para o identificador de exemplo. Se houver alunos reais vinculados, o responsável poderá escolhê-los no seletor Acompanhamento, preservando as consultas autenticadas e o RLS existentes.

No modo de exemplo, a aba Sofia utiliza a conversa geral autenticada, sem enviar o identificador fictício ou as notas como registros reais. A saudação explica que o chat oferece orientações gerais, não uma análise acadêmica dos exemplos. A análise de registros reais permanece exclusiva de alunos e períodos vinculados à conta.

O cadastro acadêmico anterior e suas funções protegidas não foram apagados do banco; somente o acesso ao cadastro foi retirado do painel. Nenhum dado pessoal ou escolar foi excluído.
