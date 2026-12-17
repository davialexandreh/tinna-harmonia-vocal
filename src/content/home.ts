/**
 * Conteúdo da Home.
 *
 * Regra: nada de dado de cliente inventado. Listas marcadas PENDENTE ficam
 * vazias e o bloco correspondente simplesmente não renderiza.
 */

/** PENDENTE (perguntas 3 e 4): números e ministérios reais. */
export const provaSocial = {
  numeros: [] as { valor: string; rotulo: string }[],
  ministerios: [] as string[],
};

export type Depoimento = {
  nome: string;
  /** Quem é a pessoa, tirado do próprio depoimento. Nada além do que ela disse. */
  papel: string;
  /** Texto enviado pela pessoa, um item por parágrafo, sem a assinatura. */
  paragrafos: string[];
};

/**
 * Depoimentos enviados pela Tinna em dezembro de 2026. Texto como as alunas
 * escreveram; só a assinatura saiu do corpo e virou `nome`, e "Tina" virou
 * "Tinna" no da Vanessa. No desktop o componente divide os cartões em duas
 * colunas de altura parecida, então a ordem aqui não precisa compensar isso.
 */
export const depoimentos: Depoimento[] = [
  {
    nome: 'Érica',
    papel: 'Aluna de harmonia vocal',
    paragrafos: [
      'Olá, meu nome é Érica e vou falar um pouco da minha experiência com as aulas de harmonia vocal.',
      'Para Tinna, gostaria de expressar minha gratidão por todo o conhecimento que você tem compartilhado comigo durante as aulas de harmonização vocal.',
      'Aprender sobre harmonia, desenvolver minha percepção musical e compreender melhor minha voz tem sido uma experiência muito especial. Cada aula representa uma oportunidade de crescimento não apenas musical, mas também pessoal.',
      'Sei que ainda tenho muito a aprender e aperfeiçoar, mas hoje consigo perceber o quanto cada ensinamento faz diferença na minha evolução.',
      'Agradeço pela paciência, dedicação, incentivo e por transmitir seu conhecimento com tanto carinho. Obrigada por acreditar no meu potencial e me ajudar a desenvolver algo que é tão especial para mim: o louvor através da música.',
      'Que Deus abençoe sua vida, sua voz e o seu talento, e que você continue sendo instrumento de crescimento na vida de tantas pessoas. ❤️',
    ],
  },
  {
    nome: 'Vanessa',
    papel: 'Aluna de harmonia vocal, contralto',
    paragrafos: [
      'As aulas com a Tinna foram um período de muito aprendizado e evolução para mim.',
      'Aprendi a fazer a divisão de vozes, algo que antes eu não sabia. Com a ajuda dela, consegui identificar em qual divisão minha voz se encaixava, e descobri que era o contralto.',
      'Ao longo das aulas, fui aprendendo a reconhecer, memorizar e acompanhar a minha voz, entendendo também os momentos certos de entrar e abrir o contralto. Além disso, desenvolvi conhecimentos sobre tempo, ritmo e afinação.',
      'Foi uma experiência muito enriquecedora, na qual pude perceber minha evolução a cada aula. Sou grata por todo o conhecimento, pela dedicação e por ter aprendido algo que antes parecia tão distante para mim.',
    ],
  },
  {
    nome: 'Kelly',
    papel: 'Grupo de louvor, quatro meses de direção vocal',
    paragrafos: [
      'Conheço a Tinna há um tempinho. Fizemos uma aula de quatro meses, em um grupo de louvor pequeno, e a contratamos para nos dar uma direção vocal.',
      'E ela é perfeita, maravilhosa para ensinar! Sabe entrar em qualquer tom que você precisar.',
      'E, mesmo tendo sido um período curto, tivemos excelentes resultados.',
    ],
  },
  {
    nome: 'Michelle',
    papel: 'Igreja Voltando pra Jesus',
    paragrafos: [
      'Meu nome é Michelle, sou da Igreja Voltando pra Jesus.',
      'Quero dizer que essas aulas que a Tinna ofereceu pra gente têm me ajudado muito, por eu ser uma pessoa muito tímida e insegura.',
      'Sou muito grata a ela! Foi uma experiência muito legal e, assim que tiver oportunidade, quero fechar mais aulas.',
    ],
  },
];

/**
 * As cinco bases do método, com o texto enviado pela Tinna em novembro de 2026.
 * Não têm nome de método nem acrônimo: aparecem numeradas.
 */
export const metodo = {
  introducao:
    'Cada etapa tem sua importância. Juntas, essas cinco bases ajudam você a compreender melhor sua voz, desenvolver suas habilidades e encontrar seu lugar na harmonia.',
  pilares: [
    {
      titulo: 'Percepção vocal',
      descricao:
        'Reconhecer a própria voz e identificar as diferentes vozes de uma música.',
    },
    {
      titulo: 'Afinação',
      descricao: 'Desenvolver a capacidade de reproduzir notas com precisão.',
    },
    {
      titulo: 'Ritmo e tempo',
      descricao:
        'Aprender a cantar respeitando a marcação e o andamento da música.',
    },
    {
      titulo: 'Harmonia vocal',
      descricao:
        'Compreender como as vozes se complementam e construir harmonias.',
    },
    {
      titulo: 'Prática em grupo',
      descricao:
        'Aplicar o aprendizado nos ensaios, desenvolvendo unidade e segurança ao cantar em conjunto.',
    },
  ],
};

export const paraQuem = {
  sim: [
    'Seu ministério canta junto, mas tudo em uníssono, e vocês querem três vozes de verdade.',
    'A segunda voz começa certa e escorrega de volta para a melodia no meio da música.',
    'Você canta back vocal e perde o fôlego antes do fim da frase.',
    'Você lidera o louvor e precisa de um roteiro de ensaio que funcione com gente ocupada.',
    'Você acha que não tem ouvido, e nunca teve alguém para te mostrar o caminho.',
    'Você quer desenvolver a sua voz com acompanhamento individual, no online.',
  ],
  nao: [
    'Você procura formação erudita, canto lírico ou preparação para conservatório.',
    'Você quer resultado sem ensaiar entre um encontro e outro.',
    'Você procura um curso gravado para assistir sozinho: aqui o trabalho é feito com acompanhamento, no presencial ou no online.',
    'Você quer aprender teoria musical pela teoria, não para cantar melhor no culto.',
  ],
};
