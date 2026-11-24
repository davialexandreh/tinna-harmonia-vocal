import { Container } from '@/components/ui/Container';
import { Secao } from '@/components/ui/Secao';
import styles from './home.module.css';

/** Texto enviado pela Tinna em novembro de 2026. */
export function ProblemaSolucao() {
  return (
    <Secao>
      <Container>
        <div className={styles.duasColunas}>
          <div>
            <h2>Seu grupo quer cantar em harmonia, mas ainda não sabe como fazer isso acontecer?</h2>
            <p>
              Encontrar as vozes, reconhecer cada linha melódica e conseguir cantar sem
              depender da voz principal são desafios comuns em muitos grupos vocais.
            </p>
            <p>
              Isso não acontece necessariamente por falta de ouvido musical ou de capacidade.
              São habilidades que precisam ser desenvolvidas com orientação, exercícios
              práticos e treinamento direcionado.
            </p>
            <p>
              Com o trabalho certo, cada integrante aprende a reconhecer sua voz, ganhar
              segurança e desenvolver independência vocal. Assim, a harmonia deixa de ser uma
              tentativa e passa a fazer parte da identidade musical do grupo.
            </p>
          </div>
          <div>
            <h2>Treinamento prático, aplicado à realidade do seu grupo</h2>
            <p>
              O grupo aprende, passo a passo, a reconhecer as vozes, identificar sua própria
              linha melódica, desenvolver segurança e cantar em harmonia sem depender o tempo
              todo da melodia principal.
            </p>
            <p>
              Tudo isso por meio de exercícios práticos, atividades direcionadas e aplicação
              nas músicas que fazem parte do repertório do grupo.
            </p>
            <p>
              Sem exigir conhecimento prévio de teoria musical. O aprendizado acontece na
              prática, respeitando o nível de cada integrante e as necessidades do grupo.
            </p>
          </div>
        </div>
      </Container>
    </Secao>
  );
}
