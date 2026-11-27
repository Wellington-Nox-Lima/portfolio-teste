# Conhecimento do projeto

## Objetivo

Portfólio estático de Wellington Lima com apresentação profissional, resultados, trajetória e contatos.

## Solicitações e soluções

### 2026-11-27 — Melhorar leitura e preparar versão de teste

- **Solicitação:** Reduzir o ruído visual da malha, equilibrar a métrica da capa, alinhar os cartões e disponibilizar uma versão separada para testes.
- **Solução:** Ajustes responsivos em `app/globals.css`; exportação estática com `GITHUB_PAGES=true` e `GITHUB_PAGES_REPO=portfolio-teste`.
- **Decisões:** A malha usa 10% de opacidade; o fundo mantém controle de pausa e respeita movimento reduzido. Os cartões mantêm seus textos e dados originais.
- **Áreas afetadas:** Capa, resultados, fundo animado e documentação.
- **Verificação:** `npm run build` passou; a exportação com prefixo `/portfolio-teste` foi aberta localmente e teve a capa e os cartões conferidos no navegador.
- **Operação:** A versão de teste deve usar endereço separado do site existente. A exportação está em `out/` e depende de hospedagem que sirva `404.html` para páginas inexistentes.
- **Pendente:** Publicação e confirmação da URL de teste.

### 2026-11-27 — Tornar a malha perceptível

- **Solicitação:** Corrigir a percepção de que o fundo Vanta não aparecia na versão publicada.
- **Diagnóstico:** Na página publicada, o canvas estava ativo, sem erros no console, mas a opacidade de 10% deixava as linhas muito discretas.
- **Solução:** Aumentar a opacidade da malha para 24% e aplicar véus suaves atrás dos textos da capa, do título de resultados e da nota da seção.
- **Decisões:** Preservar a pausa, a preferência por movimento reduzido e a cor de fundo alternativa.
- **Áreas afetadas:** `app/globals.css` e documentação.
- **Verificação:** Build estático e inspeção visual da versão publicada.
- **Operação:** Atualizar a branch `Wellington/portfolio-teste` que alimenta o GitHub Pages.
- **Pendente:** Confirmar a publicação atualizada.

## Arquitetura e regras

- Next.js exporta o site como arquivos estáticos; os dados de contato e resultados estão em `data/portfolio.ts`.
- O Vanta NET é carregado no navegador, com cor de fundo alternativa e opção de pausar.
- Os tempos e as métricas exibidos vêm do material informado pelo usuário e não devem ser alterados sem confirmação.

## Verificação

- `npm run build` compila, verifica tipos e gera a exportação estática em `out/`.
- Para GitHub Pages em um repositório de projeto, definir `GITHUB_PAGES=true` e `GITHUB_PAGES_REPO` com o nome do repositório antes da compilação.

## Riscos conhecidos

- A auditoria de dependências de 26/11/2026 apontou avisos para dependências existentes, incluindo Next.js; a aplicabilidade ao site estático ainda requer avaliação.
