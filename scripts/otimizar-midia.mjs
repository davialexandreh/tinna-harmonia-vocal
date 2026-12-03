/**
 * Prepara as mídias de `assets/` para o site.
 *
 * O build é estático (`output: 'export'`), então o next/image não otimiza nada:
 * o que for para `public/` é exatamente o que o visitante baixa. Este script é
 * a etapa que falta. Rode sempre que a Tinna mandar foto ou vídeo novo.
 *
 *   node scripts/otimizar-midia.mjs
 *
 * Imagens saem por aqui mesmo (sharp). O vídeo precisa do ffmpeg com zscale
 * (`brew install ffmpeg` no Mac, `winget install Gyan.FFmpeg` no Windows);
 * sem ele, o script avisa e pula essa parte.
 *
 * Os originais de vídeo (.mov do iPhone, centenas de MB) não vão para o git:
 * o GitHub recusa arquivo acima de 100 MB. Ficam em `assets/` só na máquina
 * de quem roda o script.
 */
import { execFile } from 'node:child_process';
import { mkdir, rm, stat } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import sharp from 'sharp';

const executar = promisify(execFile);
const raiz = join(dirname(fileURLToPath(import.meta.url)), '..');
const entrada = join(raiz, 'assets');
const saida = join(raiz, 'public', 'midia');

/** Larguras geradas para o retrato. O srcset escolhe conforme a tela. */
const LARGURAS_RETRATO = [480, 800, 1200];

const kb = (bytes) => `${(bytes / 1024).toFixed(0)} KB`;

async function tamanho(caminho) {
  try {
    return (await stat(caminho)).size;
  } catch {
    return 0;
  }
}

async function gerarRetrato() {
  const origem = join(entrada, 'photo-tinna.png');
  const original = await tamanho(origem);
  if (!original) {
    console.log('· retrato: assets/photo-tinna.png não encontrado, pulando');
    return;
  }

  for (const largura of LARGURAS_RETRATO) {
    const destino = join(saida, `tinna-${largura}.webp`);
    await sharp(origem).resize({ width: largura }).webp({ quality: 80 }).toFile(destino);
    console.log(`· retrato ${largura}px webp: ${kb(await tamanho(destino))}`);
  }

  // Fallback para navegador sem webp.
  const jpeg = join(saida, 'tinna-800.jpg');
  await sharp(origem)
    .resize({ width: 800 })
    .jpeg({ quality: 80, progressive: true, mozjpeg: true })
    .toFile(jpeg);
  console.log(`· retrato 800px jpeg: ${kb(await tamanho(jpeg))}  (original: ${kb(original)})`);
}

async function temFfmpeg() {
  try {
    await executar('ffmpeg', ['-version']);
    return true;
  } catch {
    return false;
  }
}

/**
 * Vídeos do hero, um por formato de tela.
 *
 * Os originais vêm do iPhone: 4K, 60 quadros, HEVC em HDR (HLG). Saem em
 * H.264 SDR de 30 quadros, sem áudio, com faststart. Sem a conversão de HDR
 * para SDR as cores saem lavadas na maioria dos navegadores.
 *
 * `inicio` e `duracao` escolhem o trecho do original:
 * - desktop: a Tinna anda muito pelo palco no começo; a partir dos 20s ela
 *   fica parada à direita do quadro, que é o lado onde o véu do hero é mais
 *   claro (o texto fica à esquerda). Vale para tablet também.
 * - celular: o vídeo vertical já é centrado nela; dos 16s aos 26s a câmera
 *   está estável e sem o reflexo de luz que aparece por volta dos 10s.
 *
 * O loop é emendado com fusão: o último segundo do trecho se funde com o
 * primeiro, então a volta ao começo não dá salto. O vídeo final fica com
 * `duracao - EMENDA` segundos.
 */
const VIDEOS_DO_HERO = [
  { origem: 'hero-desktop.mov', nome: 'hero-desktop', inicio: 20, duracao: 8.4, largura: 1280 },
  { origem: 'hero-mobile.mov', nome: 'hero-mobile', inicio: 16, duracao: 10, largura: 720 },
];

/**
 * Compressão. O vídeo fica sob um véu escuro de 55% a 95%, então detalhe fino
 * não aparece: 33 deixa cada arquivo perto de 1 MB sem artefato visível.
 */
const CRF = 33;

/** Segundos de fusão no ponto em que o loop recomeça. */
const EMENDA = 1;

/** HLG (HDR do iPhone) para SDR bt709. Precisa do ffmpeg com zscale. */
const HDR_PARA_SDR = [
  'zscale=t=linear:npl=100',
  'format=gbrpf32le',
  'zscale=p=bt709',
  'tonemap=tonemap=hable:desat=0',
  'zscale=t=bt709:m=bt709:r=tv',
  'format=yuv420p',
].join(',');

async function gerarVideoDoHero({ origem, nome, inicio, duracao, largura }) {
  const caminhoOrigem = join(entrada, origem);
  const original = await tamanho(caminhoOrigem);
  if (!original) {
    console.log(`· vídeo: assets/${origem} não encontrado, pulando`);
    return;
  }

  const filtro = [
    `[0:v]fps=30,scale=${largura}:-2:flags=lanczos,${HDR_PARA_SDR},split[a][b]`,
    `[a]trim=start=${EMENDA},setpts=PTS-STARTPTS[corpo]`,
    `[b]trim=end=${EMENDA},setpts=PTS-STARTPTS[cabeca]`,
    `[corpo][cabeca]xfade=transition=fade:duration=${EMENDA}:offset=${duracao - 2 * EMENDA},format=yuv420p[v]`,
  ].join(';');

  const mp4 = join(saida, `${nome}.mp4`);
  await executar('ffmpeg', [
    '-y', '-ss', String(inicio), '-t', String(duracao), '-i', caminhoOrigem,
    '-filter_complex', filtro, '-map', '[v]',
    '-an',
    '-c:v', 'libx264', '-crf', String(CRF), '-preset', 'slow',
    '-profile:v', 'high', '-pix_fmt', 'yuv420p',
    '-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709',
    '-movflags', '+faststart',
    mp4,
  ], { maxBuffer: 64 * 1024 * 1024 });
  console.log(`· vídeo ${nome}: ${kb(await tamanho(mp4))}  (original: ${kb(original)})`);

  // Sem WebM de propósito: no material anterior o VP9 ficou MAIOR que o H.264.
  // Se um vídeo novo se comportar diferente, vale testar de novo.

  // Pôster: o primeiro quadro do próprio vídeo final, para a troca do pôster
  // pelo vídeo não dar pulo. É o que aparece com movimento reduzido, em
  // conexão lenta e antes do vídeo carregar. Precisa ser leve.
  const quadro = join(saida, `${nome}-quadro.png`);
  await executar('ffmpeg', ['-y', '-i', mp4, '-frames:v', '1', quadro]);

  const poster = join(saida, `${nome}-poster.jpg`);
  await sharp(quadro)
    .jpeg({ quality: 62, progressive: true, mozjpeg: true })
    .toFile(poster);
  console.log(`· pôster ${nome}: ${kb(await tamanho(poster))}`);

  await rm(quadro, { force: true });
}

async function gerarVideo() {
  if (!(await temFfmpeg())) {
    console.log('· vídeo: ffmpeg não encontrado (brew install ffmpeg / winget install Gyan.FFmpeg). Pulando.');
    return;
  }

  for (const video of VIDEOS_DO_HERO) {
    await gerarVideoDoHero(video);
  }
}

await mkdir(saida, { recursive: true });
await gerarRetrato();
await gerarVideo();
console.log('\nPronto. Os arquivos estão em public/midia/.');
