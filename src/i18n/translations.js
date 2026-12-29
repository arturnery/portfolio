/*
  Interface (UI) translations.
  ----------------------------------------------------------------------------
  COMO ADICIONAR UM TEXTO NOVO:
    1. Adicione a mesma chave nos DOIS objetos (pt e en) abaixo.
    2. No componente: const { t } = useI18n();  ...  {t('minha_chave')}
  Se uma chave existir só num idioma, o hook devolve a própria chave como
  fallback (assim você percebe na hora que faltou traduzir).

  Obs.: os TEXTOS DOS PROJETOS não ficam aqui — eles têm PT/EN embutidos em
  src/data/projects.js (projeto.titulo[lang], projeto.descricao[lang]).
*/

export const translations = {
  pt: {
    // --- Navegação ---
    nav_projects: 'Projetos',
    nav_about: 'Sobre',
    nav_experience: 'Formação',
    nav_skills: 'Skills',
    nav_contact: 'Contato',

    // --- Toggles (aria-labels) ---
    toggle_theme: 'Alternar tema claro/escuro',
    toggle_lang: 'Mudar idioma para inglês',
    skip_to_content: 'Pular para o conteúdo',

    // --- Carrossel de imagens ---
    carousel_prev: 'Imagem anterior',
    carousel_next: 'Próxima imagem',
    carousel_goto: 'Ir para imagem',

    // --- Hero ---
    hero_role: 'Desenvolvedor Full Stack',
    hero_tagline:
      'Três projetos em produção como freelancer. Em busca de uma vaga júnior, remota.',
    hero_cta_projects: 'Ver projetos',
    hero_cta_cv: 'Baixar CV',

    // --- Resumo Profissional ---
    about_title: 'Resumo Profissional',
    about_bio:
      'Desenvolvedor Full Stack com foco em TypeScript, React/Next.js e Node.js, com experiência prática construindo aplicações completas, da modelagem do banco ao deploy em produção. Como freelancer, entreguei três projetos em produção para o mesmo cliente, trabalhando com type-safety end-to-end (tRPC + Zod), bancos serverless, APIs de LLM, testes automatizados com Vitest e infraestrutura própria (Vercel, Docker em VM Linux). Também sou formado em Direito, base que ajuda a levantar requisitos e a entender produtos jurídicos, financeiros e regulados.',
    about_seeking_label: 'O que estou buscando',
    about_seeking:
      'Uma vaga de desenvolvedor júnior, CLT ou PJ, remota, para contribuir em times de produto e evoluir em boas práticas, code review e desenvolvimento colaborativo.',
    about_ai_label: 'Como trabalho com IA',
    about_ai:
      'Uso Claude Code no fluxo diário, para implementação, testes e refatoração. Cada projeto carrega instruções de agente versionadas no repositório, com travas como exigir backup do banco antes de qualquer mudança que toque produção, e mantenho um catálogo dos padrões de defeito que já encontrei, lido antes de escrever código. Todo código gerado passa por revisão crítica antes do commit.',
    about_tech_label: 'Principais tecnologias',

    // --- Experiência & Formação ---
    experience_title: 'Experiência & Formação',
    experience_subtitle:
      'Trajetória profissional, formação acadêmica e idiomas.',
    experience_work_title: 'Experiência profissional',
    experience_education_title: 'Formação acadêmica',
    experience_languages_title: 'Idiomas',

    // --- Projetos ---
    projects_title: 'Projetos',
    projects_subtitle:
      'Uma seleção de trabalhos pagos e projetos de formação.',
    projects_featured_title: 'Trabalhos profissionais / freelance',
    projects_featured_desc:
      'Projetos reais pelos quais fui contratado. O código é aberto, exceto o do Level Pro, que tem um repositório de apresentação.',
    projects_academic_title: 'Projetos acadêmicos',
    projects_academic_desc:
      'Projetos de conclusão e formação, com foco nas decisões técnicas e no aprendizado.',
    project_repo: 'Repositório',
    project_demo: 'Ver demo',
    project_view: 'Ver projeto',

    // --- Skills ---
    skills_title: 'Skills',
    skills_subtitle: 'Tecnologias e ferramentas com que trabalho.',
    skills_cat_languages: 'Linguagens',
    skills_cat_frontend: 'Front-end',
    skills_cat_backend: 'Back-end',
    skills_cat_database: 'Banco de dados',
    skills_cat_ai: 'IA / LLM',
    skills_cat_tests: 'Testes',
    skills_cat_concepts: 'Conceitos',
    skills_cat_devops: 'DevOps / Deploy',
    skills_cat_tools: 'Ferramentas',
    skills_cat_learning: 'Estudando',

    // --- Contato ---
    contact_title: 'Contato',
    contact_subtitle:
      'Aberto a oportunidades e conversas. Vamos trocar uma ideia?',
    contact_email_cta: 'Enviar e-mail',

    // --- Footer ---
    footer_built: 'Feito com React + Vite.',
    footer_rights: 'Todos os direitos reservados.',
  },

  en: {
    // --- Navigation ---
    nav_projects: 'Projects',
    nav_about: 'About',
    nav_experience: 'Background',
    nav_skills: 'Skills',
    nav_contact: 'Contact',

    // --- Toggles (aria-labels) ---
    toggle_theme: 'Toggle light/dark theme',
    toggle_lang: 'Switch language to Portuguese',
    skip_to_content: 'Skip to content',

    // --- Image carousel ---
    carousel_prev: 'Previous image',
    carousel_next: 'Next image',
    carousel_goto: 'Go to image',

    // --- Hero ---
    hero_role: 'Full Stack Developer',
    hero_tagline: 'Three freelance projects in production. Looking for a remote junior role.',
    hero_cta_projects: 'View projects',
    hero_cta_cv: 'Download CV',

    // --- Professional Summary ---
    about_title: 'Professional Summary',
    about_bio:
      'Full Stack Developer focused on TypeScript, React/Next.js and Node.js, with hands-on experience building complete applications, from database modeling to production deployment. As a freelancer, I have delivered three projects in production for the same client, working with end-to-end type-safety (tRPC + Zod), serverless databases, LLM APIs, automated testing with Vitest, and self-managed infrastructure (Vercel, Docker on a Linux VM). I also hold a law degree, which helps me gather requirements and understand legal, financial and regulated products.',
    about_seeking_label: "What I'm looking for",
    about_seeking:
      'A remote junior developer role, to contribute to product teams and grow in best practices, code review, and collaborative development.',
    about_ai_label: 'How I work with AI',
    about_ai:
      'I use Claude Code daily, for implementation, tests and refactoring. Every project carries versioned agent instructions in the repository, including guardrails such as requiring a database backup before anything that touches production, and I keep a catalogue of the defect patterns I have already hit, read before writing code. Every generated line goes through critical review before it is committed.',
    about_tech_label: 'Core technologies',

    // --- Experience & Education ---
    experience_title: 'Experience & Education',
    experience_subtitle:
      'Professional background, academic training, and languages.',
    experience_work_title: 'Work experience',
    experience_education_title: 'Education',
    experience_languages_title: 'Languages',

    // --- Projects ---
    projects_title: 'Projects',
    projects_subtitle: 'A selection of paid work and educational projects.',
    projects_featured_title: 'Professional / freelance work',
    projects_featured_desc:
      'Real projects I was hired for. The code is public, except for Level Pro, which has a case-study repository.',
    projects_academic_title: 'Academic projects',
    projects_academic_desc:
      'Capstone and coursework projects, focused on technical decisions and learning.',
    project_repo: 'Repository',
    project_demo: 'Live demo',
    project_view: 'View project',

    // --- Skills ---
    skills_title: 'Skills',
    skills_subtitle: 'Technologies and tools I work with.',
    skills_cat_languages: 'Languages',
    skills_cat_frontend: 'Front-end',
    skills_cat_backend: 'Back-end',
    skills_cat_database: 'Database',
    skills_cat_ai: 'AI / LLM',
    skills_cat_tests: 'Testing',
    skills_cat_concepts: 'Concepts',
    skills_cat_devops: 'DevOps / Deploy',
    skills_cat_tools: 'Tools',
    skills_cat_learning: 'Learning',

    // --- Contact ---
    contact_title: 'Contact',
    contact_subtitle:
      "Open to opportunities and conversations. Let's talk?",
    contact_email_cta: 'Send email',

    // --- Footer ---
    footer_built: 'Built with React + Vite.',
    footer_rights: 'All rights reserved.',
  },
}
