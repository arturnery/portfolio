# Mudanças no currículo

Registro do que muda em `cv/curriculo.md`, para servir de lista de tarefas do
portfólio: o site precisa contar a mesma história que o CV.

Cada entrada responde três coisas: **o que mudou**, **de onde veio a informação**
(porque toda afirmação do CV tem que sobreviver a "me dá um exemplo") e **o que
isso exige no site**.

Estado do PDF: **2 páginas**, com cerca de 28pt de folga no fim da página 2 (umas
2 linhas). O EcoBot começa no fim da página 1: se o texto acima dele crescer uma
linha, o título se separa dos itens. Conferir a quebra e medir antes de cortar:

```bash
npm run cv
pdftotext -bbox public/cv/Artur-Matoso-Nery-CV.pdf - | grep -o 'yMax="[0-9.]*"' | ...
```

---

## 2026-12-29

### EcoBot reformulado: API, banco e duas fontes de dados

**No CV:** os 5 bullets do EcoBot foram reescritos (bot e API em FastAPI, coleta
com duas fontes, SQLite, 120 testes em pytest, publicação com HTTPS). Em
Habilidades, entraram FastAPI, pytest e Caddy, e saiu BeautifulSoup4, que o
projeto não usa mais.

**De onde veio:** 120 testes rodando `pytest` no repositório do EcoBot. As duas
fontes, o "9 de 45" (comparação com o Investing.com em eventos de alto impacto) e
a escolha do SQLite estão em "Decisões técnicas" do README. HTTPS, chave e coleta
foram conferidos pela internet em 2026-12-29.

**Deixado de fora:** o bug de fuso horário por IP, porque a variável que o
resolvia deixou de existir (continua contado no README). O
consumo pelo Level Pro ficou para a entrada abaixo, feita no mesmo dia. Os 120 testes não
somam nos 855, que são só de Vitest.

**No site:** feito em `projects.js` (descrição e stack), `experience.js` e
`skills.js`. **Pendente:** as capturas do card são de junho e mostram
"ForexFactory" no rodapé e títulos em inglês. Refazer com as postagens novas.

### Cópia datada do PDF

`npm run cv` passou a salvar também em `CV-ATT/`, com a data no nome. A pasta fica
fora do git.

### Level Pro: painel de dados econômicos e números novos

**No CV:** entrou o bullet do painel de 22 indicadores (a leitura é regra fixa, não
IA). A IA passou de quatro para seis fluxos (entraram a agenda por frase e o resumo
econômico). Testes de 651 para 728, tabelas de 31 para 32, total em Vitest de 855
para 932. Os 8 testes de Playwright agora aparecem como mensais no CI: eles não
rodam a cada push desde que falhavam sem defeito em máquina lenta.

**Cortado para caber em 2 páginas:** o bullet do frontend da landing page (React 19,
Vite, Tailwind, Radix), que só repetia a linha de Habilidades.

**De onde veio:** `npx vitest run` (728) e `pgTable(` em `db/schema.ts` (32), em
2026-12-29; os 22 indicadores em `lib/indicadores.ts`; a frequência do E2E em
`.github/workflows/ci.yml`. O 932 soma 728 + 49 + 155: os dois últimos vêm da
conferência de 2026-12-23 e não foram rodados de novo.

**Deixado de fora:** a busca na blockchain e a amostra pública, por espaço (estão no
README do case). O nono teste de Playwright, da amostra, porque ainda não rodou.

**No site:** feito em `projects.js` e `experience.js`. **Pendente:** uma captura do
painel no carrossel do card.

### EcoBot ligado ao Level Pro

**No CV:** o primeiro bullet do EcoBot troca "entrega o calendário a outros
sistemas" por "alimenta o calendário do Level Pro em produção".

**De onde veio:** `lib/ecobot.ts` no Level Pro (commit `af95d39`, publicado), os
eventos visíveis em `/conhecer/calendario` no site no ar e as consultas a
`/eventos` no log da API, tudo conferido em 2026-12-29.

**No site:** feito em `projects.js` e `experience.js`.

### Direito na formação, data do freelance e vaga buscada

**No CV:** entrou o Bacharelado em Direito (FAC, 2015 a 2021) na Formação. O
freelance passou de "atual" para "jan. 2026 até o momento". No Resumo, "minha
primeira oportunidade" deu lugar à vaga buscada: júnior, CLT ou PJ, remota.

**De onde veio:** os PRs #2 e #3 do site, escritos a partir do que o Artur informou
(a data do freelance é a mesma do LinkedIn).

**Deixado de fora:** a menção a Direito no Resumo. O PR #3 a tirou do site e a
deixou só na formação, e o CV segue a mesma decisão.

**No site:** já estava feito, em `experience.js`, `translations.js` e `index.html`.

---

## 2026-12-23

### Números conferidos e vocabulário de engenharia

**No CV:** Level Pro de 564 para 651 testes e de 29 para 31 tabelas; Level Cripto
PRO de 108 para 49 testes; Venda do Dia de 136 para 155; total entre projetos de
808 para 855. "Em três fronteiras" virou "em arquitetura em camadas", e entrou a
linha "Conceitos" em Habilidades. O bullet de deploy do EcoBot ficou mais curto
para caber em 2 páginas.

**De onde veio:** `npx vitest run` nos três projetos e `pgTable(` em
`db/schema.ts`. Os 108 do Level Cripto PRO valiam até abril: o commit `c6c3748`,
de 2026-08-07, reescreveu a suíte com 49 casos.

**Conferido em 2026-12-28:** a migração do EcoBot para o Investing.com já está no
GitHub dele desde 2026-08-13 (`ad9e903`). O `9ac49b2`, citado aqui antes como
pendência, é um commit deste portfólio. Falta só o README do EcoBot, que ainda
menciona o ForexFactory em dois trechos.

**No site:** feito. Testes do Venda do Dia, Playwright e "Conceitos" em Skills,
aviso de que o código do Level Pro é fechado e de que a demo do Food Explorer
hiberna.

---

## 2026-12-09

### Airdrop Tracker vira Level Pro, com código privado e repositório de apresentação

**No CV:** o bloco passou a se chamar Level Pro, o nome que a ferramenta recebeu
ao virar a plataforma da comunidade (controle financeiro, avisos com IA e trade).
O repositório de código ficou privado, então o link agora vai para o case público
(`github.com/arturnery/level-pro-case`) e a demo para `level-pro-app.vercel.app`.
Os dois bullets de LLM foram reescritos: um cobre os quatro fluxos com IA
(lançamento por frase, leitura de print, avisos e post do X) sob a mesma regra de
conferência, com a checagem de fatos contra o texto de origem; o outro junta a
disputa entre provedores com o "treino" dos avisos como memória no prompt, sem
fine-tuning. Números: 19 para 29 tabelas, 358 para 564 testes no projeto, 602
para 808 entre projetos, e entraram os 8 testes E2E em Playwright no CI. Continua
em 6 bullets e em 2 páginas, com a mesma folga de cerca de 3pt.

**De onde veio:** 564 testes rodando `npx vitest run` no projeto (39 arquivos);
29 tabelas contando `pgTable(` em `db/schema.ts`; 8 testes E2E contando `test(`
em `e2e/*.spec.ts`. Os 808 somam 564 + 108 (Level Cripto PRO) + 136 (Venda do
Dia), estes dois sem alteração. A checagem de fatos e a memória da IA estão no
README do case e no `ARCHITECTURE.md` §24 do projeto.

**Deixado de fora:** a janela de avisos pendentes e o post de resultado no X.
São funcionalidade de produto, não decisão técnica, e o bloco já está no limite
de bullets e de espaço. Estão no README do case e no card.

**No site:** feito.
- `src/data/projects.js`: título "Level Pro", descrição nova (pt 194, en 184
  caracteres), tag Playwright, `repoUrl` para o case e `demoUrl` para o endereço
  novo. O `id` e a pasta de imagens continuam `airdrop-tracker`, para não quebrar
  nada que aponte para eles.
- Capturas 1 a 5 refeitas em 1280×934 (as antigas mostravam a marca "LVL
  Airdrops" e a interface de agosto), e duas novas: `7.webp` (mural de avisos) e
  `8.webp` (post do X escolhido pela IA). O carrossel abre com login e as três
  telas de IA.
- `src/data/experience.js` (pt e en): a linha do projeto usa o nome novo.

---

## 2026-10-13

### Airdrop Tracker: integração com LLM

**No CV:** o bloco do Airdrop Tracker ganhou dois bullets sobre a integração com
LLM (lançamento por linguagem natural, com a saída do modelo tratada como
entrada não confiável e gravação sob confirmação; e a consulta em paralelo a dois
provedores, motivada pela instabilidade medida do plano gratuito). Para continuar
em 6 bullets, juntei o do documento de arquitetura com o do livro-razão, e o das
três fronteiras com o da stack. Números atualizados: 14 para 19 tabelas, 159 para
358 testes no projeto, 403 para 602 testes entre projetos. Entraram "APIs de LLM"
no resumo e a linha "IA / LLM" em Habilidades Técnicas, porque várias vagas pedem
integração com API de LLM pelo nome.

**De onde veio:** 358 testes e 19 tabelas conferidos rodando a suíte e contando
`pgTable` em `db/schema.ts` do airdrop-tracker. A faixa de 2 a 58 s e "quatro de
sete modelos sobrecarregados" vêm de medições feitas durante a implementação,
registradas no `DEVLOG.md` (Marco 50) e no README. Os 602 somam 358 + 108
(Level Cripto PRO) + 136 (Venda do Dia), estes dois sem alteração. Commits de
origem no airdrop-tracker: `02e0396` até `7003326`.

**Cortes para caber em 2 páginas:** saiu a linha "Conceitos" de Habilidades
(repetia o que os bullets já mostram); "SSH/SCP" saiu de DevOps (segue no bullet
do EcoBot); a linha de desenvolvimento assistido por IA ficou mais curta e
deixou de citar a contagem do catálogo de padrões de defeito, que cresceu e
envelheceria de novo.

**Deixado de fora:** os nomes dos modelos (Gemini 3.5 Flash Lite, Nemotron) e os
limites de uso (30 por pessoa, 300 no total). São configuração, mudam sem aviso e
não sobrevivem bem a "me dá um exemplo" daqui a três meses; estão no README.

**No site:** feito, em `src/data/projects.js`.
- Descrição do card (pt 192, en 183 caracteres) passou a citar os lançamentos em
  linguagem natural interpretados por IA.
- Tags: entraram Gemini API e OpenRouter; saíram React (implícito no Next.js) e
  Recharts.
- Captura nova (`6.webp`, 1280×934 como as demais) do formulário "Confira o
  lançamento 1 de 2", logo depois da tela de login no carrossel.
- Resumo (`src/i18n/translations.js`, pt e en) ganhou "APIs de LLM", como no CV.
- Skills (`src/data/skills.js`) ganhou o grupo "IA / LLM" (rótulo `skills_cat_ai`
  nos dois idiomas), espelhando a linha nova de Habilidades Técnicas.

---

## 2026-08-18

### Desenvolvimento assistido por IA (`b62e25d`)

**No CV:** item novo em Habilidades Técnicas, descrevendo o uso de Claude Code
por práticas (instruções de agente versionadas por projeto, catálogo de 39
padrões de defeito, revisão crítica antes do commit), não por tempo de uso.

**De onde veio:** três vagas pediram a ferramenta pelo nome, duas delas pedindo
revisão crítica do código gerado. A evidência está em `AGENTS.md` e `CLAUDE.md`
dos projetos, em `~/.claude/padroes-de-erro.md` (805 linhas, 39 padrões) e nos
141 commits com `Co-Authored-By: Claude` em 5 repositórios.

**Cuidado registrado:** o rascunho original falava em "uso diário há ~1 ano". O
primeiro commit com Claude é de 2026-05-08, cerca de três meses. Os repositórios
são públicos e estão linkados no CV, então o tempo de uso não entra.

**No site:** feito. Terceiro card em Resumo Profissional (`about_ai_label` e
`about_ai` em `src/i18n/translations.js`, renderizado por `About.jsx`), PT e EN.

### EcoBot mudou de fonte de dados (`9ac49b2`)

**No CV:** "monitora o ForexFactory" virou "monitora o calendário econômico do
Investing.com", e a linha do bug de timezone deixou de citar a fonte antiga pelo
nome.

**De onde veio:** `scraper.py` aponta para `br.investing.com` desde 2026-08-13.
A fonte antiga passou a responder 403 e a migração foi a saída.

**No site:** o card do EcoBot não nomeia a fonte, então não precisou mudar. Mas
as tags de stack ainda não citam `curl_cffi`, que substituiu `requests`.

**Pendente:** a saga do 403 (três tentativas de contorno, depois a decisão de
trocar a fonte) ainda não está no CV. Renderia um bullet melhor que o atual do
scraper, que é lista de biblioteca. Exige cortar uma linha em outro lugar.

---

## 2026-08-17

### Pós-graduação em andamento (`a41a077`)

**No CV:** Pós-graduação em Desenvolvimento Full Stack (Descomplica), em
andamento, no topo da Formação Acadêmica. A linha do ADS ganhou a instituição,
que estava faltando.

**No site:** feito, em `src/data/experience.js`. O período ficou vazio porque os
anos ainda não foram definidos; o componente esconde o período quando é `''`.

**Pendente:** preencher início e previsão de conclusão da pós, nos dois lugares.

### Airdrop Tracker e reordenação (`e484714`, `808c6c3`)

**No CV:** o Airdrop Tracker passou a abrir a Experiência, por ser o projeto mais
forte. O Rocketseat saiu da Formação Acadêmica, por ser curso pago online, e
seguiu creditado no projeto Food Explorer. A demo passou a apontar para
`lvl-airdrop.vercel.app`, já que o endereço antigo virou redirecionamento.

**De onde veio:** os números foram conferidos no repositório do projeto, não
copiados do card do portfólio. Os 159 testes vieram de rodar a suíte; a decisão
de modelar como livro-razão veio do `ARCHITECTURE.md`, escrito antes da
implementação.

**No site:** feito. Ordem dos destaques, descrições nomeando a Level Cripto como
cliente recorrente, e as cinco capturas de tela do app.

### Trabalho para um cliente recorrente (`e484714`)

**No CV:** os três projetos freelance passaram a aparecer agrupados sob a Level
Cripto, em vez de trabalhos avulsos. Responde sozinho à pergunta que se faz de
todo freelancer júnior: o trabalho foi bom o bastante para ser recontratado?

**No site:** feito, em `src/data/experience.js` e nas descrições dos cards.

---

## 2026-08-07

### O CV virou texto versionado (`75d43b5`)

Antes era um PDF exportado à mão, que saía de sincronia com o portfólio sem
ninguém perceber: o Airdrop Tracker entrou no site e nunca chegou ao currículo.
Agora `cv/curriculo.md` é a fonte e `npm run cv` gera o PDF.
