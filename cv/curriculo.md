# Artur Matoso Nery

**Desenvolvedor Full Stack**

E-mail: arturnery1997@gmail.com
LinkedIn: linkedin.com/in/artur-matoso-nery-84a4971a9/
GitHub: github.com/arturnery
Portfólio: https://arturnery.vercel.app

---

## Resumo Profissional

Desenvolvedor Full Stack com foco em TypeScript, React/Next.js e Node.js, com experiência prática construindo aplicações completas, da modelagem do banco ao deploy em produção. Como freelancer, entreguei três projetos em produção para o mesmo cliente, trabalhando com type-safety end-to-end (tRPC + Zod), bancos serverless, APIs de LLM, testes automatizados com Vitest e infraestrutura própria (Vercel, Docker em VM Linux). Busco minha primeira oportunidade como desenvolvedor júnior, para contribuir em times de produto e evoluir em boas práticas, code review e desenvolvimento colaborativo.

---

## Experiência

### Desenvolvedor Full Stack Freelancer (atual)

Cliente recorrente: **Level Cripto**. Três projetos entregues para o mesmo cliente, todos em produção e em evolução contínua: a plataforma multiusuário da comunidade, a landing page da plataforma e um bot de calendário econômico no Discord.

**Level Pro**: plataforma multiusuário da comunidade (controle financeiro de airdrops, avisos com IA e trade), em produção
Demo: https://level-pro-app.vercel.app · Case (código privado): https://github.com/arturnery/level-pro-case

- Recebi do cliente o problema, não a solução: a comunidade controlava o farming de airdrops em planilhas sem saber quanto tinha investido nem o retorno real. Levantei os requisitos, modelei o domínio e escolhi a stack.
- Escrevi o documento de arquitetura antes de implementar. A planilha misturava depósito e foto de saldo na mesma coluna, o que tornava todo somatório incorreto, então modelei o domínio como livro-razão: o saldo passa a ser resultado calculado dos lançamentos, assumindo em troca que toda variação precisa ser lançada.
- Construí em Next.js 16 (App Router, Server Components), TypeScript strict, PostgreSQL serverless (Neon) e Drizzle ORM sobre 31 tabelas, com Auth.js, aprovação manual de cadastro e isolamento por usuário, em arquitetura em camadas: leitura em consultas dedicadas, escrita em Server Actions validadas com Zod e cálculo financeiro em funções puras.
- Integrei LLM em quatro fluxos (lançamento por frase, leitura de print, avisos e post do X) com a mesma regra: a saída do modelo é entrada não confiável, conferida contra os dados reais ou contra o texto de origem (link, @ ou número que não está na fonte é descartado, porque link falso é o golpe mais comum em airdrop), e nada é gravado sem confirmação humana.
- Medi a instabilidade do plano gratuito (2 a 58 s na mesma chamada) e passei a consultar dois provedores em paralelo (Gemini e OpenRouter, API no formato da OpenAI, sem SDK), com classificação de falha e teto de custo. O "treino" da IA dos avisos é memória montada no prompt (regras, correções e referências de quem publica), sem fine-tuning.
- Escrevi 651 testes em Vitest, incluindo a integração com LLM simulando provedor sobrecarregado, travado ou respondendo lixo, e 8 testes de ponta a ponta em Playwright que rodam no CI contra Postgres descartável e uma IA falsa.

**Level Cripto PRO**: landing page full stack em produção
Projeto: https://www.levelcripto.com.br/ · Repositório: https://github.com/arturnery/LevelCriptoPRO

- Desenvolvi e publiquei em produção a landing page full stack do Level Cripto PRO, com sistema de captação de leads integrado a banco de dados.
- Migrei a aplicação de uma plataforma proprietária para uma stack open source com infraestrutura própria, reduzindo o custo de hospedagem a zero (Vercel + Neon, free tier).
- Construí o frontend com React 19, TypeScript e Vite, utilizando TailwindCSS e componentes Radix UI (Shadcn/ui), com layout responsivo e seções dinâmicas (countdown, carousel de depoimentos, FAQ).
- Implementei comunicação end-to-end com tRPC, garantindo type-safety entre cliente e servidor sem geração de código, e validação de dados com Zod (schemas únicos compartilhados).
- Desenvolvi backend em Node.js + Express com PostgreSQL serverless (Neon) via Drizzle ORM, incluindo autenticação JWT (jose), tratamento de erros e detecção de e-mails duplicados.
- Escrevi 49 testes automatizados com Vitest cobrindo validações de formulário, máscaras de telefone (BR e internacional), tratamento de erros do Drizzle e fluxo de autenticação.
- Configurei deploy serverless no Vercel: diagnostiquei e resolvi ERR_MODULE_NOT_FOUND em produção pré-compilando o handler tRPC com esbuild como bundle autossuficiente.

**EcoBot**: bot de calendário econômico para Discord, rodando 24/7 em produção
Repositório: https://github.com/arturnery/discord-eco-bot

- Desenvolvi um bot em Python que monitora o calendário econômico do Investing.com e entrega automaticamente agenda diária, alertas pré-evento e resultados com análise de surpresa (real vs. previsão) em um canal do Discord, para antecipar janelas de alta volatilidade no mercado.
- Implementei deploy em produção em VM Linux na nuvem (Oracle Cloud Always Free, Ubuntu) com Docker e docker-compose, usando `restart: always` para disponibilidade contínua, com atualização via SSH/SCP.
- Diagnostiquei e resolvi um bug que só aparecia em produção: a fonte servia horários conforme o IP do servidor, então tornei o timezone configurável por variável de ambiente, resolvendo sem alterar código.
- Implementei persistência de estado em arquivo com volume Docker para garantir idempotência: alertas e resultados não são reenviados após reinício do container, sem a complexidade de um banco de dados.
- Construí o scraper com BeautifulSoup4 + lxml e retry automático (5 tentativas), além de filtros configuráveis de moeda e impacto via variáveis de ambiente.

---

## Projetos

### Portfólio pessoal: SPA estático, responsivo e bilíngue
Site: https://arturnery.vercel.app · Repositório: https://github.com/arturnery/portfolio

- Construí do zero com React 18 + Vite, sem bibliotecas de UI, cada dependência evitada por decisão registrada no README: CSS Modules com design tokens em custom properties para centralizar o theming, internacionalização PT/EN própria em um objeto mais um hook, e dark/light mode aplicado por script inline antes do React montar, para não piscar o tema errado.
- Separei conteúdo de apresentação, com projetos e perfil em arquivos de dados que a UI só consome, e tratei acessibilidade desde o início: HTML semântico, skip link, foco visível, contraste AA e `prefers-reduced-motion` respeitado.

### Venda do Dia: PWA offline-first (TCC do curso de ADS)
Demo: https://arturnery.github.io/projeto-PEXV-faculdade-descomplica/ · Repositório: https://github.com/arturnery/projeto-PEXV-faculdade-descomplica

- Desenvolvi um PWA de controle de vendas diárias para uma mercearia de bairro, funcionando offline via Service Worker e com custo de manutenção zero. Representei dinheiro em centavos inteiros para evitar erro de ponto flutuante e isolei a lógica de negócio do DOM para torná-la testável.
- Cobri o sistema com 155 testes automatizados em Vitest, rodando no GitHub Actions a cada push.
- **Stack:** JavaScript, HTML, CSS, PWA, Service Worker, Vitest, GitHub Actions.

### Food Explorer: cardápio digital full stack (conclusão da formação Rocketseat)
Demo: https://foodexplorerrs.netlify.app · Repositório: https://github.com/arturnery/food-explorer

- Desenvolvi uma aplicação full stack de cardápio digital para restaurantes: autenticação JWT com acesso por perfil (admin e cliente) em rotas protegidas, CRUD de pratos com upload de imagens e busca por nome ou ingrediente, praticando modelagem relacional e organização cliente/servidor.
- **Stack:** React, Vite, Styled-components, Node.js, Express, SQLite, Knex, JWT.

---

## Formação Acadêmica

**Pós-graduação em Desenvolvimento Full Stack, Descomplica.** Em andamento.

**Tecnólogo em Análise e Desenvolvimento de Sistemas, Descomplica.** Conclusão: 2025

---

## Habilidades Técnicas

- **Linguagens:** TypeScript, JavaScript, Python, SQL
- **Frontend:** React, Next.js (App Router, Server Components), Vite, TailwindCSS, Radix UI / Shadcn, Styled-components, CSS Modules, PWA / Service Worker, acessibilidade (WCAG AA)
- **Backend:** Node.js, Express, tRPC, Server Actions, Zod, JWT (jose), Auth.js, bcrypt, Python (discord.py, BeautifulSoup4)
- **Banco de Dados:** PostgreSQL (Neon serverless), MySQL, SQLite, Drizzle ORM (migrations versionadas), Knex
- **IA / LLM:** APIs de LLM (Gemini, OpenRouter, formato OpenAI), saída estruturada validada com Zod, fallback de provedor
- **Testes:** Vitest (855 testes escritos entre projetos), Playwright (E2E no CI), jsdom, GitHub Actions
- **DevOps / Deploy:** Docker (docker-compose, volumes, restart policy), Vercel, Oracle Cloud (VM Linux), Git/GitHub, esbuild
- **Conceitos:** SOLID, Clean Code, arquitetura em camadas, modelagem de dados
- **Desenvolvimento assistido por IA:** Claude Code no dia a dia, com instruções de agente versionadas por projeto, catálogo próprio de padrões de defeito e revisão de todo código gerado antes do commit

---

## Idiomas

Português nativo. Inglês intermediário (leitura e escrita técnica).
