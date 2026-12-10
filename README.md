# Gabriel Abdon · Portfólio em React

Estudante do 1º período de Engenharia de Software com interesse em programação de jogos, game design e arte. Este portfólio reúne uma game jam, um projeto de pesquisa e um jogo em concepção.

![Página inicial do portfólio de Gabriel Abdon, com tema escuro e painel interativo de tinta](docs/capa.jpg)

**[Abrir o portfólio publicado](https://portfolio-gabriel-abdon.vercel.app/)** · [Perfil no GitHub](https://github.com/gbabdon) · [LinkedIn](https://www.linkedin.com/in/gabriel-abdon-558988426/) · [Roteiro de apresentação](docs/roteiro-apresentacao.md)

## Projetos

| Projeto | Fase | O que o portfólio mostra |
| --- | --- | --- |
| **Gota de Tinta** | Em desenvolvimento | Gravação da game jam com uma personagem que atravessa uma paisagem desenhada. |
| **PIBIT Cérebro–Máquina** | Em fase inicial | Projeto acadêmico sobre comunicação entre o cérebro e sistemas computacionais. |
| **Amidst Memories** | Em fase inicial | Projeto de jogo em concepção. |

## O que experimentar no site

- **Painel de tinta** — clique na grade ou use o botão **Pingar tinta**. As marcas são desenhadas a partir do estado do componente.
- **Projetos** — filtre por fase. A seleção fica na URL, e Gota de Tinta conta com um vídeo com controles de reprodução.
- **Sobre mim** — veja o perfil do Gabriel e os repositórios recentes carregados da API pública do GitHub. Use o botão no cabeçalho para alternar entre os temas claro e escuro.

## Capturas de desktop e celular

<details>
<summary>Ver a página completa no desktop</summary>

![Página inicial completa no desktop](docs/desktop.jpg)

</details>

<details>
<summary>Ver a página completa no celular</summary>

<img src="docs/mobile.jpg" width="290" alt="Página inicial na versão para celular">

</details>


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

[Visitar o portfólio na Vercel](https://portfolio-gabriel-abdon.vercel.app/). O projeto está configurado para Vercel com o preset **Vite**. O `vercel.json` entrega `index.html` quando uma página, como `/sobre` ou `/projetos/gota-de-tinta`, é aberta diretamente. O React Router usa a URL para renderizar a rota correta. [Guia de Vite na Vercel](https://vercel.com/docs/frameworks/frontend/vite)

## Reflexão do Entregável 7

Separar páginas, componentes e serviços facilita encontrar onde cada mudança deve ser feita. A página Sobre mim organiza o conteúdo, a lista decide como exibir o resultado e o serviço lida com o formato da API do GitHub. Também consigo mudar o estilo de um botão em um único componente e aproveitar a alteração em várias páginas. Essa independência se torna mais importante à medida que o projeto ganha novas telas e interações.

## Reflexão do Entregável 8

Um portfólio publicado permite que outra pessoa use o mesmo projeto no computador ou no celular e entenda o resultado pela própria experiência. O README aparece na página inicial do repositório e pode ser o primeiro contato de um recrutador com o código. As capturas e o resumo dão contexto, o deploy permite explorar a interface e as instruções mostram como executar o projeto e examinar as decisões técnicas.
