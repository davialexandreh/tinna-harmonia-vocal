import { WhatsAppCTA } from '@/components/cta/WhatsAppCTA';
import { Button } from '@/components/ui/Button';
import { Card, CardIcone } from '@/components/ui/Card';
import { Container } from '@/components/ui/Container';
import { Grid } from '@/components/ui/Grid';
import { SecHead } from '@/components/ui/SecHead';
import { Secao } from '@/components/ui/Secao';
import { site } from '@/content/site';
import { servicos, solucoes } from '@/content/servicos';
import styles from './home.module.css';

/**
 * As seis modalidades de trabalho da Tinna, com o texto dela. Fica logo
 * depois do método e é o destino do botão "Descubra como posso ajudar" do
 * hero (#servicos). O detalhe do presencial em grupo continua em /workshops/.
 */
export function Servicos() {
  return (
    <Secao id="servicos">
      <Container>
        <SecHead
          centro
          titulo={
            <>
              {solucoes.titulo} <em>{solucoes.tituloDestaque}</em>
            </>
          }
          descricao={solucoes.introducao}
        />
        <p className={styles.chamadaDaLista}>{solucoes.chamadaDaLista}</p>
        <Grid>
          {servicos.map((servico) => (
            <Card key={servico.titulo}>
              <CardIcone nome={servico.icone} />
              <h3>{servico.titulo}</h3>
              <p>{servico.descricao}</p>
            </Card>
          ))}
        </Grid>
        <div className={styles.fecho}>
          <h3>{solucoes.fecho.titulo}</h3>
          <p>{solucoes.fecho.texto}</p>
        </div>
        <div className={styles.acaoCentral}>
          <WhatsAppCTA
            mensagem={site.whatsapp.mensagens.geral}
            tamanho="lg"
            origem="home-servicos"
          >
            Falar com a Tinna
          </WhatsAppCTA>{' '}
          <Button href="/workshops/" variante="ghost" tamanho="lg">
            Ver o treinamento em grupo
          </Button>
        </div>
      </Container>
    </Secao>
  );
}
