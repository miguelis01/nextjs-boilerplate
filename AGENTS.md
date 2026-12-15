# AGENTS.md

Boilerplate Next.js para novos projetos. Num projeto criado a partir dele, troque esta linha por uma frase sobre o que o projeto é.

Para configurar um repositório novo (GitHub, Vercel, secrets), siga o `SETUP.md`. Ele basta: não é preciso investigar o repositório.

## Stack

Next.js (App Router), React e TypeScript. As versões estão no `package.json`.

- Não use o TypeScript 7: o Next 16.2 não encontra nele a API de compilador de que precisa, e o `next build` falha.

## Comandos

```bash
npm run dev     # servidor de desenvolvimento
npm run build   # build de produção (também roda a checagem de tipos)
npm run start   # serve o build
npm run lint    # ESLint (config em eslint.config.mjs)
npm run format  # formata o projeto com o Prettier
npm run test    # testes com o Vitest, em modo watch (usa o último build)
npm run check   # faz o build e roda os testes uma vez
```

Os testes precisam do banco: suba o Postgres local com `docker compose up -d`. As credenciais ficam no `.env.development`, fora do Git, que define `POSTGRES_USER`, `POSTGRES_PASSWORD`, `POSTGRES_DB` e `DATABASE_URL` (porta 5435, sem usar `${...}`).

## Quality gates

- **pre-commit** (Husky + lint-staged): roda `eslint --fix` e `prettier --write` nos arquivos em stage, e pode alterá-los no commit.
- **CI** (GitHub Actions, em todo pull request): ESLint, `prettier --check`, `next build` e os testes do Vitest.
- **Revisão do Claude** nos pull requests, quando o repositório tem o secret `ANTHROPIC_API_KEY`.

## Convenções

- **Mínimo de código.** Não adicione configuração, ferramentas ou dependências sem necessidade real.
- Siga as convenções atuais do App Router: Server Components por padrão e `"use client"` só onde houver interatividade.
- **Toda rota tem teste E2E** em `app/routes.test.ts`: a requisição passa pelo servidor de verdade e, se a rota usa o banco, pelo Postgres de verdade. Não use mocks.
- O conteúdo do site é em português (pt-BR). Código e mensagens de commit são em inglês.
