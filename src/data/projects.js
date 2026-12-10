export const statuses = {
  desenvolvimento: 'Em desenvolvimento',
  inicial: 'Em fase inicial',
};

export const projects = [
  {
    slug: 'gota-de-tinta',
    title: 'Gota de Tinta',
    kind: 'Game jam',
    status: 'desenvolvimento',
    description: 'Uma pequena gota atravessa um cenário que parece recortado e colado à mão.',
    body: 'No vídeo, a personagem escura percorre uma paisagem de árvores, nuvens e folhagens desenhadas. O cenário se desloca enquanto ela caminha e salta por esse mundo de papel.',
    poster: '/midia/gota-de-tinta.webp',
    video: '/midia/gota-de-tinta.mp4',
    icon: 'drop',
  },
  {
    slug: 'pibit-cerebro-maquina',
    title: 'PIBIT Cérebro–Máquina',
    kind: 'Pesquisa acadêmica',
    status: 'inicial',
    description: 'Projeto de pesquisa sobre a comunicação entre o cérebro e sistemas computacionais.',
    body: 'O projeto está em fase inicial. Seu tema é a interface cérebro–máquina, área que estuda como sinais do cérebro podem ser interpretados por um sistema computacional.',
    icon: 'signal',
  },
  {
    slug: 'amidst-memories',
    title: 'Amidst Memories',
    kind: 'Projeto de jogo',
    status: 'inicial',
    description: 'Projeto de jogo em fase inicial de concepção.',
    body: 'Amidst Memories é um projeto de jogo em fase inicial. A proposta ainda está sendo definida e faz parte da minha trajetória de aprendizado em desenvolvimento de jogos.',
    icon: 'layers',
  },
];
