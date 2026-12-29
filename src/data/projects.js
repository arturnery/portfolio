/*
  ============================================================================
  PROJETOS — edite SÓ este arquivo para adicionar/atualizar projetos.
  ============================================================================

  Cada projeto tem o formato:

    {
      id:        'slug-unico',          // string única (usada como key)
      titulo:    { pt: '...', en: '...' },
      descricao: { pt: '...', en: '...' },
      stack:     ['React', 'Node'],     // tags exibidas no card
      categoria: 'freelance',           // 'freelance' | 'academico' | 'pessoal'
      destaque:  true,                  // true -> faixa de destaque no topo
      repoUrl:   'https://...',         // '' ou null oculta o botão
      demoUrl:   'https://...',         // '' ou null oculta o botão
      imagens:   ['/images/projects/<projeto>/1.webp'], // 1 pasta por projeto (ver regras)
      autoplay:  true,                  // (opcional) carrossel passa sozinho
    }

  REGRAS DE LAYOUT (automáticas, você não mexe no componente):
    • destaque: true  -> renderiza na faixa "Trabalhos profissionais / freelance"
                         (cards maiores) no topo.
    • destaque: false -> renderiza no grid de baixo.
    • repoUrl/demoUrl vazios -> o botão correspondente some sozinho.
    • imagens com 2+ -> vira carrossel (setas + bolinhas).
    • imagens com 1  -> imagem única (sem setas).
    • imagens [] ou ausente -> placeholder listrado.

  FILTRO FUTURO: como cada projeto já tem `categoria`, dá pra adicionar um
  filtro depois só lendo esse campo — nada no resto do código precisa mudar.

  Para ADICIONAR um projeto: copie um objeto, troque o `id` e os textos.
*/

export const projects = [
  // ----------------------------------------------------------------------
  // 1) FREELANCE / PROFISSIONAL — destaque (seu ativo mais forte)
  // ----------------------------------------------------------------------
  {
    id: 'airdrop-tracker',
    titulo: {
      pt: 'Level Pro',
      en: 'Level Pro',
    },
    descricao: {
      pt: 'Fui contratado pela Level Cripto para criar a plataforma da comunidade: controle financeiro de airdrops com lançamentos em linguagem natural, mural de avisos escrito por IA e operações de trade.',
      en: 'I was hired by Level Cripto to build their community platform: financial tracking for crypto airdrops with plain-language entries, an AI-written announcement board and trade calls.',
    },
    stack: ['Next.js', 'TypeScript', 'Tailwind', 'PostgreSQL', 'Drizzle ORM', 'Auth.js', 'Gemini API', 'OpenRouter', 'Playwright'],
    categoria: 'freelance',
    destaque: true,
    // O código é privado (trabalho para cliente em uso): o link vai para o
    // repositório de apresentação, com README, decisões técnicas e telas.
    repoUrl: 'https://github.com/arturnery/level-pro-case',
    demoUrl: 'https://level-pro-app.vercel.app',
    autoplay: true, // carrossel passa sozinho (pausa no hover/foco, respeita reduce-motion)
    // 8 telas: login, lançamento por IA, mural de avisos, post do X escolhido
    // pela IA, visão geral, projetos, contas e histórico. As de IA vêm logo
    // depois do login por serem o diferencial do projeto.
    imagens: [
      '/images/projects/airdrop-tracker/1.webp',
      '/images/projects/airdrop-tracker/6.webp',
      '/images/projects/airdrop-tracker/7.webp',
      '/images/projects/airdrop-tracker/8.webp',
      '/images/projects/airdrop-tracker/2.webp',
      '/images/projects/airdrop-tracker/3.webp',
      '/images/projects/airdrop-tracker/4.webp',
      '/images/projects/airdrop-tracker/5.webp',
    ],
  },
  {
    id: 'level-cripto-pro',
    titulo: {
      pt: 'Level Cripto PRO',
      en: 'Level Cripto PRO',
    },
    descricao: {
      pt: 'Fui contratado para desenvolver a página de vendas full stack do Level Cripto PRO, do banco de dados ao deploy em produção, incluindo o sistema de captação de leads com validação dos dados e testes automatizados.',
      en: 'I was hired to build the full stack sales page for Level Cripto PRO, from the database to production deployment, including the lead-capture system with data validation and automated tests.',
    },
    stack: ['React', 'TypeScript', 'tRPC', 'Zod', 'Node.js', 'PostgreSQL', 'Drizzle ORM', 'Vitest'],
    categoria: 'freelance',
    destaque: true,
    repoUrl: 'https://github.com/arturnery/LevelCriptoPRO',
    demoUrl: 'https://www.levelcripto.com.br',
    // Uma imagem -> renderiza como imagem única (sem setas).
    imagens: ['/images/projects/level-cripto-pro/1.webp'],
  },
  {
    id: 'ecobot',
    titulo: {
      pt: 'EcoBot',
      en: 'EcoBot',
    },
    descricao: {
      pt: 'Fui contratado pela Level Cripto para levar a agenda econômica ao Discord, com alertas e análise de surpresa. Roda 24/7 e entrega o mesmo calendário a outros sistemas por uma API protegida por chave.',
      en: 'I was hired by Level Cripto to bring the economic calendar to Discord, with alerts and surprise analysis. It runs 24/7 and serves the same calendar to other systems through a key-protected API.',
    },
    stack: ['Python', 'FastAPI', 'discord.py', 'SQLite', 'pytest', 'Docker', 'Caddy', 'Oracle Cloud'],
    categoria: 'freelance',
    destaque: true,
    repoUrl: 'https://github.com/arturnery/discord-eco-bot',
    demoUrl: null, // bot de Discord: sem demo web (o card esconde o botão sozinho)
    autoplay: true, // carrossel passa sozinho (pausa no hover/foco, respeita reduce-motion)
    // 4 mensagens do bot no Discord (agenda, alerta, resultados, legenda).
    imagens: [
      '/images/projects/ecobot/1.webp',
      '/images/projects/ecobot/2.webp',
      '/images/projects/ecobot/3.webp',
      '/images/projects/ecobot/4.webp',
    ],
  },

  // ----------------------------------------------------------------------
  // 2) ACADÊMICOS — grid normal (enquadramento honesto: formação/aprendizado)
  // ----------------------------------------------------------------------
  {
    id: 'tcc-ads',
    titulo: {
      pt: 'Venda do Dia',
      en: 'Venda do Dia',
    },
    descricao: {
      pt: 'Meu TCC de ADS: um app PWA de controle de vendas diárias para uma mercearia de bairro, que funciona offline e sem custo de manutenção. Pratiquei decisões como representar dinheiro em centavos (inteiros) para evitar erros de ponto flutuante, isolar a lógica de negócio do DOM para testar e cobrir o sistema com 155 testes automatizados.',
      en: 'My Systems Analysis capstone: a PWA for daily sales control at a neighborhood grocery store, working offline at zero maintenance cost. I practiced decisions like handling money as integer cents to avoid floating-point errors, isolating business logic from the DOM for testing and covering it with 155 automated tests.',
    },
    stack: ['JavaScript', 'HTML', 'CSS', 'PWA', 'Service Worker', 'Vitest', 'GitHub Actions'],
    categoria: 'academico',
    destaque: false,
    repoUrl: 'https://github.com/arturnery/projeto-PEXV-faculdade-descomplica',
    demoUrl: 'https://arturnery.github.io/projeto-PEXV-faculdade-descomplica/',
    imagens: ['/images/projects/tcc-ads/1.webp'],
  },
  {
    id: 'rocketseat-final',
    titulo: {
      pt: 'Food Explorer',
      en: 'Food Explorer',
    },
    descricao: {
      pt: 'Aplicação full stack de cardápio digital para restaurantes: autenticação JWT, acesso por perfil (admin e cliente), CRUD de pratos com upload de imagens e busca por nome ou ingrediente. Projeto de conclusão da formação Rocketseat, onde pratiquei rotas protegidas, modelagem relacional e a organização cliente/servidor. O primeiro acesso à demo pode demorar: o servidor gratuito hiberna.',
      en: 'Full stack digital menu application for restaurants: JWT authentication, role-based access (admin and customer), dish CRUD with image uploads and search by name or ingredient. Capstone project from the Rocketseat program, where I practiced protected routes, relational modeling and client/server organization. The first demo load may be slow: the free server sleeps when idle.',
    },
    stack: ['React', 'Vite', 'Styled-components', 'Node.js', 'Express', 'SQLite', 'Knex', 'JWT'],
    categoria: 'academico',
    destaque: false,
    repoUrl: 'https://github.com/arturnery/food-explorer',
    demoUrl: 'https://foodexplorerrs.netlify.app',
    imagens: ['/images/projects/food-explorer/1.webp'],
  },
]

/* Helpers usados pela seção de Projetos (mantêm o componente simples). */
export const featuredProjects = projects.filter((p) => p.destaque)
export const otherProjects = projects.filter((p) => !p.destaque)
