/*
  SKILLS agrupadas por categoria.
  Cada grupo tem uma `labelKey` (texto traduzido em src/i18n/translations.js)
  e uma lista de itens. Para adicionar uma skill, inclua a string na lista.
  Para um grupo novo: crie a chave `skills_cat_*` nos dois idiomas e adicione
  um objeto aqui.
*/

export const skillGroups = [
  {
    id: 'languages',
    labelKey: 'skills_cat_languages',
    items: ['TypeScript', 'JavaScript', 'Python', 'SQL'],
  },
  {
    id: 'frontend',
    labelKey: 'skills_cat_frontend',
    items: [
      'React',
      'Next.js',
      'Vite',
      'TailwindCSS',
      'Radix UI / Shadcn',
      'Styled-components',
      'CSS Modules',
      'HTML',
      'CSS',
      'PWA / Service Worker',
      'WCAG AA',
    ],
  },
  {
    id: 'backend',
    labelKey: 'skills_cat_backend',
    items: [
      'Node.js',
      'Express',
      'tRPC',
      'Server Actions',
      'Zod',
      'JWT (jose)',
      'Auth.js',
      'bcrypt',
      'Python (discord.py)',
      'BeautifulSoup4',
    ],
  },
  {
    id: 'database',
    labelKey: 'skills_cat_database',
    items: ['PostgreSQL (Neon)', 'MySQL', 'SQLite', 'Drizzle ORM', 'Knex'],
  },
  {
    id: 'ai',
    labelKey: 'skills_cat_ai',
    items: ['Gemini API', 'OpenRouter', 'OpenAI-compatible API', 'JSON mode + Zod'],
  },
  {
    id: 'tests',
    labelKey: 'skills_cat_tests',
    items: ['Vitest', 'Playwright (E2E)', 'jsdom', 'GitHub Actions'],
  },
  {
    id: 'concepts',
    labelKey: 'skills_cat_concepts',
    items: ['SOLID', 'Clean Code', 'Layered Architecture', 'Data Modeling'],
  },
  {
    id: 'devops',
    labelKey: 'skills_cat_devops',
    items: ['Docker', 'Vercel', 'Oracle Cloud (VM Linux)', 'Git / GitHub', 'esbuild', 'SSH/SCP'],
  },
]
