import { Container } from '@/components/ui/Container';
import { Grid } from '@/components/ui/Grid';
import { SecHead } from '@/components/ui/SecHead';
import { Secao } from '@/components/ui/Secao';
import { depoimentos } from '@/content/home';
import styles from './home.module.css';

/**
 * Depoimentos em texto. O primeiro, mais longo, é o destaque: no desktop ocupa
 * a coluna da esquerda inteira e os outros empilham ao lado.
 */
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
          {depoimentos.map((d) => (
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
        </Grid>
      </Container>
    </Secao>
  );
}
