# Gabriel Abdon · Portfólio em React

Portfólio acadêmico de Gabriel Abdon, estudante do 1º período de Engenharia de Software. O site reúne projetos de pesquisa e jogos em elaboração e apresenta seu interesse por programação, game design e arte.

## O que explorar

- **Início** apresenta Gabriel, destaca Gota de Tinta e traz um estudo interativo em React. É possível adicionar marcas de tinta com o ponteiro ou com o botão **Pingar tinta** e limpar o painel a qualquer momento.
- **Projetos** reúne **Gota de Tinta**, **PIBIT Cérebro–Máquina** e **Amidst Memories**. O filtro por fase fica na URL. Cada projeto tem uma rota própria e Gota de Tinta inclui a gravação original da demonstração.
- **Sobre mim** apresenta o retrato, o percurso acadêmico e as ferramentas, com links para GitHub e LinkedIn. A página consulta os quatro repositórios públicos mais atualizados no perfil de Gabriel.

## Capturas

![Página inicial em um navegador desktop](docs/desktop.jpg)

<img src="docs/mobile.jpg" width="290" alt="Página inicial na versão para celular">

## Como rodar localmente

Use Node.js 24 e pnpm. Na pasta que contém `package.json`, execute os comandos abaixo.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Abra o endereço exibido pelo Vite. Para conferir o código, gerar o build de produção e abrir sua prévia, execute:

```sh
pnpm run lint
npm run build
pnpm preview
```

O resultado do build fica em `dist/`.

## Estrutura do projeto

| Pasta | Responsabilidade |
| --- | --- |
| `src/pages/` | Início, listagem de projetos, detalhes, perfil e rota inválida |
| `src/components/` | Layout com cabeçalho, rodapé e `Outlet`, componentes base `Button` e `Card`, painel de tinta e lista de repositórios |
| `src/contexts/` | Context API do tema, com modo claro e escuro e preferência salva em `localStorage` |
| `src/services/` | Requisição e validação dos dados retornados pela API |
| `src/hooks/` | Estado da consulta, cancelamento e nova tentativa, além do título de cada página |
| `src/data/` | Resumos dos projetos, fases e links do perfil |
| `public/` | Foto, gravação, capa extraída do vídeo e fontes com suas licenças |

O site usa React, React Router, Vite, Tailwind CSS e ESLint. Tailwind fornece utilitários de espaçamento, composição e responsividade. O CSS define a paleta, a tipografia e o painel de pixels, que respeita a preferência de movimento reduzido.

A página Sobre mim usa o [endpoint público de repositórios do GitHub](https://api.github.com/users/gbabdon/repos?type=owner&sort=updated&per_page=4). O serviço verifica o status HTTP e o formato dos resultados. O hook cancela a chamada quando a página é desmontada ou quando o tempo limite é atingido. A interface apresenta carregamento, ausência de resultados e falha com opção de tentar novamente.

## Publicação

O endereço público será adicionado aqui após o deploy. O projeto está configurado para Vercel com o preset **Vite**. O `vercel.json` entrega `index.html` quando uma página, como `/sobre` ou `/projetos/gota-de-tinta`, é aberta diretamente. O React Router usa a URL para renderizar a rota correta. [Guia de Vite na Vercel](https://vercel.com/docs/frameworks/frontend/vite)

## Reflexão do Entregável 7

Separar páginas, componentes e serviços facilita encontrar onde cada mudança deve ser feita. A página Sobre mim organiza o conteúdo, a lista decide como exibir o resultado e o serviço lida com o formato da API do GitHub. Também consigo mudar o estilo de um botão em um único componente e aproveitar a alteração em várias páginas. Essa independência se torna mais importante à medida que o projeto ganha novas telas e interações.

## Reflexão do Entregável 8

Um portfólio publicado permite que outra pessoa use o mesmo projeto no computador ou no celular e entenda o resultado pela própria experiência. O README aparece na página inicial do repositório e pode ser o primeiro contato de um recrutador com o código. As capturas e o resumo dão contexto, o deploy permite explorar a interface e as instruções mostram como executar o projeto e examinar as decisões técnicas.
