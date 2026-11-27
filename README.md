```markdown
# 🎓 Portal Academy

> Plataforma web integrada de gestão escolar, engajamento familiar e acompanhamento socioemocional para a educação básica, equipada com agente conversacional de Inteligência Artificial (**Sofia**).

[![Aplicação Online](https://img.shields.io/badge/Demo_Online-Acessar_Plataforma-4f46e5?style=for-the-badge)](https://react-9bkuw3.onspace.build/)
![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-PostgreSQL_%2B_RLS-3FCF8E?style=for-the-badge&logo=supabase&logoColor=black)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?style=for-the-badge&logo=tailwind-css&logoColor=white)

---

## 📋 Sobre o Projeto

O **Portal Academy** nasceu para resolver um gargalo comum nas instituições de ensino fundamental e médio: a dispersão de informações entre bilhetes físicos, planilhas isoladas e grupos de mensagens não auditados. 

Desenvolvido como uma *Single Page Application* (SPA), o sistema centraliza rotinas administrativas, acompanhamento pedagógico em tempo real, cuidado socioemocional e suporte automatizado 24/7 em um ambiente seguro e aderente à **LGPD** (Lei nº 13.709/2018).

🔗 **Acesse a aplicação:** [https://react-9bkuw3.onspace.build/](https://react-9bkuw3.onspace.build/)  
*(Dica: utilize a rota `/demonstracao` para explorar todos os perfis com dados fictícios sem necessidade de cadastro).*

---

## ✨ Funcionalidades Principais

* **🔐 Controle de Acesso Baseado em Papéis (RBAC):**
  * **Administrador:** Gestão de usuários, estruturação de turmas, indicadores globais de frequência, notas e acompanhamento operacional.
  * **Professor:** Lançamento de notas parciais/finais, chamada digital e publicação de tarefas por turma.
  * **Aluno:** Boletim digital, calendário dinâmico de provas e alertas visuais preventivos quando a frequência se aproxima ou fica abaixo de **75%**.
  * **Responsável (Família):** Painel unificado para acompanhar o desempenho escolar e a assiduidade dos dependentes vinculados.
* **🩺 Cuidado Integral & LGPD:**
  * **Ficha Confidencial de Saúde:** Registro de alergias, medicações contínuas e necessidades de acessibilidade protegido por duplo consentimento e trilha de auditoria (`academy_health_audit`).
  * **Apoio Psicopedagógico:** Canal dedicado para agendamento de atendimento com psicólogos e orientadores educacionais da escola.
* **🤖 Sofia — Secretária Virtual com IA:**
  * Assistente conversacional integrado via *Edge Functions* e **Google Gemini** para tirar dúvidas sobre provas, médias e navegação no sistema.
  * **Resiliência com Fallback Determinístico:** Caso a API externa enfrente instabilidade ou limite de requisições (`HTTP 429/402`), a Sofia alterna automaticamente para um motor de regras local (`responseMode: 'basic'`), garantindo disponibilidade contínua.

---

## 🛠️ Arquitetura e Tecnologias

* **Front-end:** React 18, TypeScript, Vite, Tailwind CSS, TanStack React Query e Zod (validação de esquemas em runtime).
* **Back-end & Banco de Dados:** Supabase (PostgreSQL), Autenticação via JWT/PKCE, *Remote Procedure Calls* (`RPCs` com `SECURITY DEFINER`) e políticas granulares de **Row Level Security (RLS)** no nível de linha.
* **IA & Serverless:** Edge Functions (OnSpace Cloud) conectadas ao modelo `google/gemini-3-flash-preview`.
* **Qualidade & Testes:** Jest para testes unitários, validação de isolamento RLS no PostgreSQL e avaliação de usabilidade via *System Usability Scale* (SUS).

---

## 📂 Estrutura de Pastas

```text
Portal-Academy/
├── docs/                  # Documentação técnica (RBAC, LGPD, Arquitetura e Sofia IA)
├── public/                # Arquivos estáticos públicos
├── src/
│   ├── assets/            # Identidade visual e elementos gráficos
│   ├── components/
│   │   ├── features/      # Dashboards, cartões métricos e chat da Sofia
│   │   ├── forms/         # Formulários validados com Zod (login, saúde, agendamentos)
│   │   └── layout/        # Menus laterais, cabeçalhos e navegação
│   ├── constants/         # Dados isolados para o modo /demonstracao
│   ├── hooks/             # Custom hooks (useSchoolWorkspace com React Query)
│   ├── lib/               # Cliente Supabase, schemas Zod e lógica da Sofia IA
│   ├── pages/             # Rotas principais (Landing, Login, Dashboards multi-perfil)
│   └── styles/            # Estilos globais e tokens Tailwind
└── supabase/
    ├── functions/         # Edge Function (sofia-assistant)
    ├── migrations/        # Scripts DDL, políticas RLS e procedures RPC
    └── tests/             # Scripts SQL de verificação de segurança e isolamento

```

---

## 🚀 Como Executar Localmente

### Pré-requisitos

* **Node.js** (v18 ou superior)
* **npm** ou **yarn**
* Conta/projeto configurado no **Supabase**

### Passo a passo

1. **Clone o repositório:**
```bash
git clone [https://github.com/gabrieltduart/Portal-Academy.git](https://github.com/gabrieltduart/Portal-Academy.git)
cd Portal-Academy

```


2. **Instale as dependências:**
```bash
npm install

```


3. **Configure as variáveis de ambiente:**
Crie um arquivo `.env` na raiz do projeto com as credenciais do seu projeto Supabase:
```env
VITE_SUPABASE_URL=sua_url_do_supabase
VITE_SUPABASE_ANON_KEY=sua_chave_anon_do_supabase

```


4. **Inicie o servidor de desenvolvimento:**
```bash
npm run dev

```


5. **Execute a suíte de testes unitários (opcional):**
```bash
npm test

```



---

## 📊 Métricas e Resultados Acadêmicos

Durante a fase de homologação e avaliação do projeto, o sistema atingiu os seguintes indicadores:

* **91,2%** de cobertura de testes unitários nos módulos críticos de cálculo de médias, frequência e fallback da IA.
* **88,5 pontos** na escala de usabilidade **SUS** (*System Usability Scale*), classificado na faixa de excelência.
* **82,5%** de resolução autônoma de dúvidas operacionais pela assistente Sofia.
* **78%** de redução média no tempo de execução de rotinas administrativas em comparação a processos fragmentados.

---

## 👥 Autores

Projeto desenvolvido como trabalho acadêmico para o curso de **Ciência da Computação / Análise e Desenvolvimento de Sistemas** no **Centro Universitário dos Guararapes (UNIFG)**:

* **Gabriel Teixeira Duarte** — [@gabrieltduart](https://github.com/gabrieltduart)
* **Marcelo Henrique**
* **Thiago Cauás**



```

Basta copiar o bloco acima, abrir o arquivo `README.md` direto pelo navegador no seu repositório do GitHub (clicando no ícone de lápis para editar) e colar! Se quiser adicionar os links do GitHub do Marcelo e do Thiago na seção de autores ou incluir prints das telas, é só me passar os links que eu encaixo.

```
