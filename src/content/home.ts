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

/** PENDENTE (pergunta 3): depoimentos reais, texto ou vídeo. */
export const depoimentos = [] as {
  nome: string;
  papel: string;
  texto: string;
  /** Caminho do vídeo vertical, quando houver. */
  video?: string;
}[];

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

export const niveis = [
  {
    nivel: 'nível 01',
    titulo: 'iniciante',
    itens: [
      'Conhecendo a própria voz',
      'Classificação de naipe',
      'Respiração e apoio',
      'Aquecimento antes do culto',
      'Afinação: primeiros passos',
      'Cantando com playback',
    ],
  },
  {
    nivel: 'nível 02',
    titulo: 'intermediário',
    itens: [
      'Segunda voz na prática',
      'Terças e sextas',
      'Sustentando contra a melodia',
      'Microfone e retorno',
      'Dinâmica no grupo',
      'Resistência vocal',
    ],
  },
  {
    nivel: 'nível 03',
    titulo: 'avançado',
    itens: [
      'Arranjo de três vozes',
      'Harmonias de passagem',
      'Conduzindo o naipe',
      'Ensaio por naipe',
      'Repertório do culto',
      'Autonomia do grupo',
    ],
  },
];

export const paraQuem = {
  sim: [
    'Seu ministério canta junto, mas tudo em uníssono, e vocês querem três vozes de verdade.',
    'A segunda voz começa certa e escorrega de volta para a melodia no meio da música.',
    'Você canta back vocal e perde o fôlego antes do fim da frase.',
    'Você lidera o louvor e precisa de um roteiro de ensaio que funcione com gente ocupada.',
    'Você acha que não tem ouvido, e nunca teve alguém para te mostrar o caminho.',
  ],
  nao: [
    'Você procura formação erudita, canto lírico ou preparação para conservatório.',
    'Você quer resultado sem ensaiar entre um encontro e outro.',
    'Você espera um curso online pronto para assistir hoje: o atendimento agora é presencial.',
    'Você quer aprender teoria musical pela teoria, não para cantar melhor no culto.',
  ],
};
