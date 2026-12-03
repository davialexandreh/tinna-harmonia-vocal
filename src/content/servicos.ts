/**
 * Modalidades de trabalho da Tinna, com o texto que ela enviou em dezembro de
 * 2026. Aparecem na seção de serviços da Home, logo depois do método, no
 * lugar dos antigos níveis (iniciante, intermediário, avançado).
 *
 * O nome de cada modalidade já diz se é online ou presencial; o Kit Voz é
 * material, não aula.
 */
import type { NomeDeIcone } from '@/components/ui/Icone';

export const solucoes = {
  titulo: 'Soluções em harmonia vocal',
  tituloDestaque: 'para o seu ministério',
  introducao:
    'Cada ministério tem uma realidade, um ritmo e necessidades diferentes. Por isso, ofereço treinamentos e acompanhamentos que desenvolvem as vozes, fortalecem a harmonia e ajudam o grupo a cantar com mais segurança e unidade.',
  chamadaDaLista: 'Conheça minhas modalidades de trabalho',
  fecho: {
    titulo: 'Vamos desenvolver a harmonia do seu ministério?',
    texto:
      'Cada grupo tem suas particularidades. Entre em contato para conversarmos sobre a necessidade do seu ministério e encontrarmos a melhor forma de trabalhar juntos.',
  },
};

export const servicos: {
  icone: NomeDeIcone;
  titulo: string;
  descricao: string;
}[] = [
  {
    icone: 'grupo',
    titulo: 'Treinamento presencial em grupo',
    descricao:
      'Treinamento direcionado a ministérios de louvor, trabalhando percepção vocal, divisão de naipes, uníssono, construção de harmonias e prática em conjunto.',
  },
  {
    icone: 'fone',
    titulo: 'Treinamento individual online',
    descricao:
      'Acompanhamento individual para desenvolver percepção musical, afinação, identificação vocal e construção de harmonias, respeitando as necessidades de cada participante.',
  },
  {
    icone: 'pessoa',
    titulo: 'Aula individual avulsa online',
    descricao:
      'Um encontro individual para trabalhar dificuldades específicas, esclarecer dúvidas e desenvolver habilidades vocais de acordo com a necessidade do aluno.',
  },
  {
    icone: 'nota',
    titulo: 'Acompanhamento de ensaios',
    descricao:
      'Acompanhamento presencial dos ensaios do ministério, auxiliando na organização vocal, divisão de vozes, construção de arranjos e direcionamento musical durante a prática.',
  },
  {
    icone: 'presente',
    titulo: 'Kit Voz',
    descricao:
      'Material de apoio para os estudos e treinamentos vocais, com exercícios e recursos que auxiliam na prática e no desenvolvimento vocal dos participantes.',
  },
  {
    icone: 'microfone',
    titulo: 'Workshop de Harmonia Vocal',
    descricao:
      'Encontros presenciais e dinâmicos voltados ao desenvolvimento vocal de ministérios de louvor, com atividades práticas de percepção musical, identificação de naipes, construção de harmonias, afinação e aplicação dos conhecimentos em grupo.',
  },
];
