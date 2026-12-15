# Configuração de um repositório novo

O que fazer fora do código ao criar um projeto a partir deste boilerplate. O template copia só os arquivos: rulesets, secrets, Apps e projeto na Vercel precisam ser refeitos em cada repositório.

## 1. Criar o repositório

- [ ] No [boilerplate](https://github.com/miguelis01/nextjs-boilerplate), clique em **Use this template** → **Create a new repository**. Se o botão não aparecer, marque **Template repository** em **Settings** → **General** do boilerplate.
- [ ] Escolha a visibilidade. No plano Free do GitHub, rulesets só funcionam em repositório público; em privado, é preciso o Pro.

## 2. Ruleset da `main`

Sem ele, dá para fazer merge com o CI quebrado e push direto na `main`.

- [ ] No boilerplate, em **Settings** → **Rules** → **Rulesets**, abra o menu do ruleset `main` e exporte o JSON.
- [ ] No repositório novo, na mesma tela, use **New ruleset** → **Import a ruleset**, confira e clique em **Create**.

Para criar à mão, a configuração é esta:

| Opção                                 | Valor                                                                    |
| ------------------------------------- | ------------------------------------------------------------------------ |
| Enforcement status                    | Active                                                                   |
| Target branches                       | Default branch                                                           |
| Restrict deletions                    | ligado                                                                   |
| Block force pushes                    | ligado                                                                   |
| Require a pull request before merging | ligado, com 0 aprovações                                                 |
| Require status checks to pass         | `ESLint and Prettier` e `Type check and build` (ambos do GitHub Actions) |

Os nomes dos checks são os `name` dos jobs em `.github/workflows/lint.yml` e `build.yml`. Se renomear um job, atualize o ruleset, senão os PRs ficam esperando um check que não existe.

## 3. Vercel

- [ ] Na Vercel, **Add New** → **Project** e importe o repositório. Se ele não aparecer na lista, libere o acesso no App da Vercel, em [github.com/settings/installations](https://github.com/settings/installations).
- [ ] Cadastre as variáveis de ambiente do projeto, se houver. Os arquivos `.env*` não vão para o Git. Mudanças nas variáveis só valem a partir do próximo deploy.
- [ ] Configure o domínio, se houver.

Depois disso, cada PR ganha um deploy de preview e cada merge na `main` vai para produção.

## 4. Revisão do Claude nos PRs (opcional)

Cada push em um PR gera uma revisão, cobrada na sua chave de API.

- [ ] Instale o [App do Claude](https://github.com/apps/claude) no repositório.
- [ ] Crie uma chave no [Claude Console](https://platform.claude.com) e salve em **Settings** → **Secrets and variables** → **Actions**, com o nome `ANTHROPIC_API_KEY`.

Sem o secret, o check `Claude review` fica verde mesmo sem revisar nada.

## 5. Dependabot

As atualizações semanais já funcionam pelo `.github/dependabot.yml`. Os alertas de vulnerabilidade são separados:

- [ ] Ative **Dependabot alerts** em **Settings** → **Advanced Security**. Para não repetir isso em cada projeto, ative para todos os repositórios novos em [github.com/settings/security_analysis](https://github.com/settings/security_analysis).

## 6. Conferir

Abra um PR qualquer e veja se:

- [ ] `ESLint and Prettier` e `Type check and build` aparecem como **Required**.
- [ ] A Vercel comentou com o link do preview.
- [ ] O Claude comentou no PR, se você fez o passo 4.

Com tudo pronto, apague este arquivo e a linha que aponta para ele no `AGENTS.md`.
