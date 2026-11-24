'use client';

import { useSyncExternalStore } from 'react';
import { site } from '@/content/site';
import { inscrever, lerConsentimento, lerConsentimentoNoServidor } from '@/lib/consentimento';
import { MEDICAO_CONFIGURADA } from '@/lib/medicao';
import { whatsappUrl } from '@/lib/whatsapp';
import styles from './WhatsAppFlutuante.module.css';

/**
 * Botão do WhatsApp fixo no canto inferior direito, em todas as páginas.
 *
 * Sai de cena enquanto o banner de cookies está aberto: os dois disputam o pé
 * da tela no celular, e o banner precisa de resposta antes.
 *
 * Fica no fim do <body> de propósito: os testes leem o primeiro CTA de
 * WhatsApp da página esperando a mensagem de workshop, e este usa a geral.
 */
export function WhatsAppFlutuante() {
  const consentimento = useSyncExternalStore(
    inscrever,
    lerConsentimento,
    lerConsentimentoNoServidor,
  );

  if (MEDICAO_CONFIGURADA && consentimento === 'pendente') return null;

  return (
    <a
      href={whatsappUrl(site.whatsapp.mensagens.geral)}
      target="_blank"
      rel="noopener noreferrer"
      className={styles.botao}
      aria-label="Falar com a Tinna no WhatsApp"
      data-evento="whatsapp"
      data-origem="flutuante"
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- export estático: next/image não otimiza aqui */}
      <img src="/midia/whatsapp.png" alt="" width={60} height={60} decoding="async" />
    </a>
  );
}
