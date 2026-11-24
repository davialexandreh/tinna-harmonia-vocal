import { site } from '@/content/site';

/**
 * Monta o link wa.me com mensagem pré-preenchida.
 *
 * Toda captação de lead do site passa por aqui. Se um dia entrar formulário
 * + e-mail marketing, o ponto de troca é este arquivo e o WhatsAppCTA.
 */
export function whatsappUrl(mensagem: string): string {
  return `https://wa.me/${site.whatsapp.numero}?text=${encodeURIComponent(mensagem)}`;
}

/**
 * Número no jeito que se escreve no Brasil: "(11) 94730-8383".
 *
 * Parte do mesmo `site.whatsapp.numero` do link, para que o número exibido e
 * o do wa.me nunca fiquem diferentes. Tira o DDI 55 e separa DDD e prefixo.
 */
export function telefoneFormatado(numero: string = site.whatsapp.numero): string {
  const semDdi = numero.startsWith('55') ? numero.slice(2) : numero;
  const ddd = semDdi.slice(0, 2);
  const local = semDdi.slice(2);
  return `(${ddd}) ${local.slice(0, -4)}-${local.slice(-4)}`;
}
