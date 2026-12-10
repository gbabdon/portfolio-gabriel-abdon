# Gabriel Abdon · Roteiro de apresentação

## Pitch de 3 minutos

### 0:00–0:30 · Abertura

> Sou Gabriel Abdon, estou no primeiro período de Engenharia de Software e quero me especializar em desenvolvimento de jogos. Gosto tanto da programação quanto da criação de mecânicas, cenários e personagens. No portfólio, reuni um jogo de game jam, um projeto de pesquisa e um jogo em fase inicial.

Apresente a tela inicial. Use **Pingar tinta** e mostre como limpar o painel.

### 0:30–1:10 · Projetos e vídeo

> Gota de Tinta é um jogo em desenvolvimento para uma game jam. A gravação mostra uma gota atravessando um cenário com desenhos e texturas de papel. Também estão no portfólio o PIBIT Cérebro–Máquina e o Amidst Memories, ambos em fase inicial.

Clique em **Explorar projetos**, mostre o filtro **Em fase inicial**, volte para **Todos** e abra **Gota de Tinta**. Mostre alguns segundos do vídeo. Fale da sua contribuição com um exemplo real.

### 1:10–1:55 · Interação e rotas

> No painel inicial, cada marca de tinta tem uma posição guardada no estado do componente. Quando adiciono ou limpo uma marca, o React renderiza as células a partir dessa lista. Na galeria, o filtro fica na URL. O React Router também lê o identificador de cada projeto e escolhe a página. O cabeçalho e o rodapé ficam no mesmo layout, e o Outlet encaixa o conteúdo da rota.

Abra **InkPanel.jsx** se pedirem para apontar onde a lista muda. Mostre a URL do filtro e a rota de um projeto.

### 1:55–2:40 · Tema e API

> O ThemeContext compartilha a preferência entre as páginas, e o localStorage recupera o valor depois de recarregar. Em Sobre mim, a lista de repositórios é carregada pela API pública do GitHub. O serviço faz e valida a requisição. O hook controla carregamento, resultado ou erro, e a tela mostra a resposta.

Abra **Sobre mim**, alterne o tema e aponte para **Repositórios recentes**. Se houver demora, mostre o estado exibido na tela.

### 2:40–3:00 · Encerramento

> A separação entre dados, páginas e componentes me permite incluir um novo projeto reaproveitando os mesmos cartões e rotas. O README explica como rodar o site e documenta as decisões de arquitetura. Meu próximo objetivo é registrar a evolução dos jogos com novas demonstrações.

## Perguntas da banca

| Pergunta | Resposta para ensaiar |
| --- | --- |
| O que muda quando você pinga tinta? | Atualizo o array de marcas com useState. Cada entrada guarda a posição da gota e o React transforma esse array em elementos na grade. |
| Por que Context no tema e useState no painel? | O tema precisa ser compartilhado entre páginas. As marcas do painel pertencem só àquela interação, então o estado fica dentro do componente. |
| Por que guardar o filtro na URL? | Posso recarregar a página ou compartilhar o endereço já com a fase selecionada. O filtro é lido a partir de useSearchParams. |
| Como a rota de detalhe escolhe o jogo? | A URL fornece um slug. useParams lê esse valor e a página encontra o objeto correspondente no arquivo de projetos. |
| Onde entrou o Tailwind? | Nas classes reutilizadas de botão e cartão e na grade responsiva. O CSS próprio define cores, fontes e a aparência detalhada do painel. |
| O que acontece se a API falhar? | O hook encerra a espera quando atinge o limite e entra em estado de erro. A tela oferece uma nova tentativa. |
| Por que separar o serviço de API? | O serviço resolve o HTTP e valida os dados. A interface usa o resultado e pode mudar sua apresentação sem reescrever a requisição. |
| Por que usar controles nativos no vídeo? | O navegador já oferece reprodução, volume e tela cheia. O poster aparece antes de tocar, e o vídeo fica sem autoplay para a pessoa escolher quando carregar. |
| O que é Outlet? | É o ponto do layout compartilhado onde o React Router coloca a página ativa. |
| Por que existe vercel.json? | Ao abrir uma rota pelo endereço direto, a Vercel serve o index.html. A aplicação carrega, lê a URL e renderiza a página certa. |

## Arquivos para deixar abertos

- **src/components/InkPanel.jsx** — estado local e interação com a grade.
- **src/pages/Projects.jsx** — filtro por fase na URL.
- **src/main.jsx** e **src/components/Layout.jsx** — definição das rotas e Outlet.
- **src/contexts/ThemeContext.jsx** — tema global e localStorage.
- **src/services/api.js** e **src/hooks/useRepositories.js** — fetch, validação e estado.
