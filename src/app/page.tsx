import type { Metadata } from 'next';
import { CtaFinal } from '@/components/home/CtaFinal';
import { Depoimentos } from '@/components/home/Depoimentos';
import { Faq } from '@/components/home/Faq';
import { Ferramentas } from '@/components/home/Ferramentas';
import { Hero } from '@/components/home/Hero';
import { Metodo } from '@/components/home/Metodo';
import { Servicos } from '@/components/home/Servicos';
import { ParaQuem } from '@/components/home/ParaQuem';
import { ProblemaSolucao } from '@/components/home/ProblemaSolucao';
import { ProvaSocial } from '@/components/home/ProvaSocial';
import { RevelaSecoes } from '@/components/home/RevelaSecoes';
import { SobreResumo } from '@/components/home/SobreResumo';
import { FaqLd, PessoaESericoLd } from '@/components/seo/DadosEstruturados';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

export default function Home() {
  return (
    <>
      {/*
        Sem <link rel="preload"> para o pôster do hero: ele é um <picture> no
        HTML, que o navegador acha sozinho e já pede com prioridade alta. O
        preload só fazia falta quando o pôster era o atributo `poster` do
        <video>, que o navegador não antecipa. Com `media`, o preload ainda
        baixava o pôster da outra tela em alguns casos.
      */}
      <RevelaSecoes />
      <PessoaESericoLd />
      <FaqLd />
      <Hero />
      <ProvaSocial />
      <ProblemaSolucao />
      <Metodo />
      <Servicos />
      <SobreResumo />
      <Depoimentos />
      <ParaQuem />
      <Ferramentas />
      <Faq />
      <CtaFinal />
    </>
  );
}
