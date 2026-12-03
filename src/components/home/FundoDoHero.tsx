'use client';

import { useEffect, useRef } from 'react';
import styles from './home.module.css';

type ConexaoDoNavegador = {
  saveData?: boolean;
  effectiveType?: string;
};

/**
 * Até onde a tela é de celular em pé. Abaixo disso o hero fica vertical
 * (proporção 0,4 a 0,6) e o vídeo vertical cabe inteiro; acima, do tablet em
 * diante, o hero já é horizontal (1,1 a 2,3) e o vídeo do desktop serve.
 *
 * A mesma regra escolhe o pôster (no <picture>) e o vídeo (no script), então
 * os dois nunca discordam. O CSS repete o valor em `home.module.css`.
 */
const TELA_DE_CELULAR = '(max-width: 600px)';

const MIDIA = {
  celular: {
    video: '/midia/hero-mobile.mp4',
    poster: '/midia/hero-mobile-poster.jpg',
  },
  tela: {
    video: '/midia/hero-desktop.mp4',
    poster: '/midia/hero-desktop-poster.jpg',
  },
} as const;

/**
 * Decide se vale a pena baixar e tocar o vídeo de fundo.
 *
 * Diz não quando a pessoa pediu menos movimento no sistema, quando o celular
 * está em economia de dados ou quando a conexão é lenta: o vídeo é decoração,
 * e 1 MB no 4G de alguém que veio do link da bio não é decoração barata.
 */
function podeTocarVideo(): boolean {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;

  const conexao = (navigator as Navigator & { connection?: ConexaoDoNavegador }).connection;
  if (conexao?.saveData) return false;
  if (conexao?.effectiveType && ['slow-2g', '2g', '3g'].includes(conexao.effectiveType)) {
    return false;
  }

  return true;
}

/**
 * Fundo do hero: o pôster desde o primeiro quadro, o vídeo só se couber.
 *
 * São dois vídeos, um vertical para celular e um horizontal para tablet e
 * desktop. O atributo `poster` do <video> não escolhe imagem por tela, então
 * o pôster é um <picture> embaixo do vídeo, já no HTML do servidor. O
 * <picture> nunca sai da página: o vídeo só aparece por cima, do mesmo
 * tamanho, quando começa a tocar. Trocar um elemento pelo outro já custou caro
 * (o LCP no celular pulou de 1,7s para 2,5s quando o <img> era substituído).
 *
 * Sem `autoplay` e sem `src` no HTML: quem escolhe o arquivo e manda tocar é o
 * script, e só depois de checar movimento reduzido, economia de dados e
 * velocidade da conexão. Sem JavaScript, o que fica é o pôster parado, que é o
 * resultado correto. E nenhum byte de vídeo é baixado antes dessa decisão.
 */
export function FundoDoHero() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !podeTocarVideo()) return;

    // O vídeo fica transparente até ter quadro para mostrar: enquanto carrega,
    // quem aparece é o pôster, sem tela preta no meio.
    const aoTocar = () => {
      video.dataset.tocando = '';
    };
    video.addEventListener('playing', aoTocar, { once: true });

    video.src = window.matchMedia(TELA_DE_CELULAR).matches
      ? MIDIA.celular.video
      : MIDIA.tela.video;

    video.play().catch(() => {
      // Navegador recusou a reprodução automática: o pôster já está na tela e
      // dá conta do recado sozinho.
    });

    return () => video.removeEventListener('playing', aoTocar);
  }, []);

  return (
    <div className={styles.fundo} aria-hidden="true">
      <picture>
        <source media={TELA_DE_CELULAR} srcSet={MIDIA.celular.poster} width={720} height={1280} />
        <img
          className={styles.midiaDeFundo}
          src={MIDIA.tela.poster}
          width={1280}
          height={720}
          alt=""
          fetchPriority="high"
        />
      </picture>
      <video
        ref={videoRef}
        className={[styles.midiaDeFundo, styles.videoDeFundo].join(' ')}
        muted
        loop
        playsInline
        preload="none"
      />
      <div className={styles.veu} />
    </div>
  );
}
