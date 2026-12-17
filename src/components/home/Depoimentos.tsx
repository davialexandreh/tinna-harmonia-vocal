import { Container } from '@/components/ui/Container';
import { Grid } from '@/components/ui/Grid';
import { SecHead } from '@/components/ui/SecHead';
import { Secao } from '@/components/ui/Secao';
import { depoimentos, type Depoimento } from '@/content/home';
import styles from './home.module.css';

/**
 * Peso fixo de cada cartão (aspa, autor e respiro interno), em caracteres de
 * texto equivalentes. Sem ele, dois cartões curtos contariam como um longo.
 */
const PESO_DO_CARTAO = 300;

/**
 * Divide os depoimentos em duas colunas de altura parecida: cada cartão vai
 * para a coluna com menos texto até ali. Numa grade comum os textos de
 * tamanhos muito diferentes deixariam cartões esticados com espaço vazio.
 */
function emDuasColunas(lista: Depoimento[]): [Depoimento[], Depoimento[]] {
  const colunas: [Depoimento[], Depoimento[]] = [[], []];
  const pesos = [0, 0];

  for (const depoimento of lista) {
    const indice = pesos[0] <= pesos[1] ? 0 : 1;
    colunas[indice].push(depoimento);
    pesos[indice] += PESO_DO_CARTAO + depoimento.paragrafos.join('').length;
  }

  return colunas;
}

export function Depoimentos() {
  if (depoimentos.length === 0) return null;

  return (
    <Secao>
      <Container>
        <SecHead
          centro
          titulo={
            <>
              Quem já cantou <em>com a Tinna</em>
            </>
          }
        />
        <Grid colunas={2} className={styles.depoimentos}>
          {emDuasColunas(depoimentos).map((coluna, indice) => (
            <div key={indice} className={styles.depoimentosColuna}>
              {coluna.map((d) => (
                <figure key={d.nome} className={styles.depoimento}>
                  <blockquote>
                    {d.paragrafos.map((paragrafo) => (
                      <p key={paragrafo.slice(0, 40)}>{paragrafo}</p>
                    ))}
                  </blockquote>
                  <figcaption className={styles.autor}>
                    <b>{d.nome}</b>
                    <span>{d.papel}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          ))}
        </Grid>
      </Container>
    </Secao>
  );
}
