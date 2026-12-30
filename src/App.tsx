/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  Check,
  Instagram,
  Linkedin,
  Mail,
  MessageCircle,
} from 'lucide-react';
import {BrandMark} from './components/BrandMark';
import {CheckoutButton} from './components/CheckoutButton';
import {FaqAccordion} from './components/FaqAccordion';
import {MediaFrame} from './components/MediaFrame';
import {Model3DPreview} from './components/Model3DPreview';
import {ReportOverviewSchematic} from './components/ReportOverviewSchematic';
import {Reveal} from './components/Reveal';
import {
  ASSETS,
  OFFER,
  SOCIAL_LINKS,
} from './config/siteConfig';

const DELIVERABLES = [
  'Peso previsto da estrutura',
  'Consumo previsto de aço por metro quadrado',
  'Custo previsto do aço',
  'Consideração dos parâmetros de vento da região',
  'Observações sobre fatores que podem alterar o peso',
  'Relatório personalizado em PDF',
  'Relatório personalizado com a logo da sua empresa',
];

const OFFER_MAIN_ITEMS = [
  'Análise do consumo de aço da sua obra',
  'Relatório personalizado em PDF com a logo da sua empresa',
  'Entrega em até 48 horas depois que eu receber todos os dados',
];

const MODEL_3D_ITEMS = [
  'Modelo personalizado com as medidas informadas',
  'Estrutura representada em barras',
  'Página exclusiva para visualizar o modelo',
  'Visualização interativa em 3D',
  'Possibilidade de girar e aproximar a estrutura',
];

const TARGET_AUDIENCE = [
  'Trabalha com estruturas metálicas',
  'Fabrica ou monta galpões',
  'É serralheiro ou metalúrgico',
  'Trabalha em uma construtora',
  'Precisa passar um orçamento antes de ter o projeto completo',
  'Quer reduzir o risco de errar o peso da estrutura',
];

const AFTER_PURCHASE_STEPS = [
  'Você conclui a compra pela Hotmart.',
  'Você recebe acesso ao formulário da sua obra.',
  'Você me encaminha as medidas e os arquivos disponíveis.',
  'Eu analiso as informações.',
  'Eu preparo o seu relatório.',
  'Eu te entrego o PDF em até 48 horas depois de receber todos os dados.',
  'Você pode falar comigo para entender melhor os resultados da análise.',
];

function getSocialIcon(id: (typeof SOCIAL_LINKS)[number]['id']) {
  switch (id) {
    case 'instagram':
      return <Instagram className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />;
    case 'linkedin':
      return <Linkedin className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />;
    case 'whatsapp':
      return <MessageCircle className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />;
    case 'email':
      return <Mail className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />;
  }
}

export default function App() {
  return (
    <div id="topo" className="min-h-screen bg-obsidian text-[#F4F5F7]">
      <main>
        {/* SEÇÃO PRINCIPAL (sem barra superior; logo discreta no conteúdo) */}
        <section className="border-b border-steel-border bg-obsidian">
          <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
            <div className="mb-8 sm:mb-10">
              <BrandMark compact />
            </div>

            <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="flex flex-col justify-center lg:col-span-6">
                <h1 className="font-display text-[clamp(2rem,3.6vw,3.15rem)] font-bold leading-[1.09] tracking-[-0.025em] text-white">
                  Você pode estar passando um{' '}
                  <span className="text-gold-hover underline decoration-gold/60 decoration-2 underline-offset-4">
                    orçamento errado
                  </span>{' '}
                  para o seu cliente.
                </h1>

                <p className="mt-5 max-w-[46ch] font-display text-[19px] font-semibold leading-[1.35] text-steel-light sm:text-[21px]">
                  Descubra{' '}
                  <span className="text-gold-hover">
                    quanto aço sua obra pode consumir
                  </span>{' '}
                  antes de fechar negócio.
                </p>

                <div className="mt-5 max-w-[54ch] space-y-3 text-[15.5px] leading-[1.7] text-steel-light sm:text-[16px]">
                  <p>
                    Um <span className="font-medium text-risk">erro no peso</span>{' '}
                    da estrutura pode{' '}
                    <span className="font-semibold text-risk underline decoration-risk/45 underline-offset-4">
                      comprometer todo o lucro da obra
                    </span>
                    .
                  </p>
                  <p className="text-steel-muted">
                    Eu criei O Mapa da Sua Obra para ajudar você a entender melhor
                    os números antes de enviar o preço ao seu cliente.
                  </p>
                </div>

                <div className="mt-8 flex flex-col items-start gap-4">
                  <CheckoutButton
                    label="QUERO ANALISAR MINHA OBRA"
                    size="lg"
                  />
                  <div className="space-y-1 text-[13.5px] leading-relaxed text-steel-muted">
                    <p>
                      <span className="font-medium text-gold-hover">
                        Uma obra por compra.
                      </span>
                    </p>
                    <p>
                      <span className="font-medium text-gold-hover">
                        Eu te entrego
                      </span>{' '}
                      o relatório em até 48 horas depois que receber todos os dados
                      necessários.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col justify-center lg:col-span-6">
                <MediaFrame
                  src={ASSETS.galpaoImageUrl}
                  alt="Galpão industrial metálico de alma cheia do portfólio da LL Engenharia"
                  aspectClass="aspect-[16/10] lg:h-full lg:min-h-[380px] lg:aspect-auto"
                  fallbackKind="structure"
                  fallbackLabel="Espaço reservado para a foto do galpão de alma cheia do portfólio."
                />
              </div>
            </div>
          </div>
        </section>

        {/* SEÇÃO DO PROBLEMA */}
        <section className="border-b border-steel-border bg-surface">
          <Reveal className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
            <div className="max-w-[68ch]">
              <h2 className="font-display text-[clamp(1.7rem,2.9vw,2.45rem)] font-bold leading-[1.15] tracking-[-0.02em] text-white">
                Um <span className="text-risk">erro no peso</span> pode consumir
                todo o seu lucro.
              </h2>
              <p className="mt-4 text-[16px] leading-[1.72] text-steel-light">
                Quando o peso da estrutura fica abaixo do necessário, o{' '}
                <span className="font-semibold text-risk">prejuízo</span> aparece
                depois, na compra do aço, na fabricação ou na montagem.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-px border border-steel-border bg-steel-border md:grid-cols-3">
              <div className="flex flex-col bg-obsidian p-6 sm:p-8">
                <span className="font-mono text-[12.5px] font-semibold text-risk tabular-nums">
                  01
                </span>
                <h3 className="mt-4 font-display text-[19px] font-bold leading-snug text-white">
                  Peso da estrutura abaixo do necessário
                </h3>
                <p className="mt-2.5 text-[14.5px] leading-relaxed text-steel-muted">
                  A aproximação inicial esconde o risco de{' '}
                  <span className="text-risk">orçamento abaixo do custo</span>.
                </p>
              </div>
              <div className="flex flex-col bg-obsidian p-6 sm:p-8">
                <span className="font-mono text-[12.5px] font-semibold text-risk tabular-nums">
                  02
                </span>
                <h3 className="mt-4 font-display text-[19px] font-bold leading-snug text-white">
                  Custo do material maior que o previsto
                </h3>
                <p className="mt-2.5 text-[14.5px] leading-relaxed text-steel-muted">
                  A diferença aparece no fechamento da compra e gera{' '}
                  <span className="text-risk">perda de lucro</span>.
                </p>
              </div>
              <div className="flex flex-col bg-obsidian p-6 sm:p-8">
                <span className="font-mono text-[12.5px] font-semibold text-risk tabular-nums">
                  03
                </span>
                <h3 className="mt-4 font-display text-[19px] font-bold leading-snug text-white">
                  Desconto concedido sem conhecer o limite da margem
                </h3>
                <p className="mt-2.5 text-[14.5px] leading-relaxed text-steel-muted">
                  Sem referência de consumo, qualquer negociação pode virar{' '}
                  <span className="text-risk">prejuízo</span>.
                </p>
              </div>
            </div>

            <div className="mt-8 rounded-sm border border-gold/40 bg-obsidian px-6 py-5 sm:px-8 sm:py-6">
              <p className="font-display text-[18px] font-semibold leading-snug text-white sm:text-[21px]">
                Antes de passar o preço, descubra{' '}
                <span className="text-gold-hover">
                  quanto aço essa obra pode consumir
                </span>
                .
              </p>
            </div>
          </Reveal>
        </section>

        {/* SEÇÃO COMO FUNCIONA */}
        <section className="border-b border-steel-border bg-obsidian">
          <Reveal className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
            <h2 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-[1.14] tracking-[-0.02em] text-white">
              Como eu faço a análise
            </h2>

            <div className="mt-10 grid grid-cols-1 gap-px border border-steel-border bg-steel-border md:grid-cols-3">
              <div className="flex flex-col bg-surface p-7 sm:p-8">
                <span className="font-mono text-[12.5px] font-semibold text-gold tabular-nums">
                  Etapa 1
                </span>
                <h3 className="mt-4 font-display text-[19px] font-bold leading-snug text-white">
                  Você me encaminha os dados da sua obra
                </h3>
                <p className="mt-3 text-[15px] leading-[1.68] text-steel-muted">
                  Você me envia as medidas, a localização, o tipo de cobertura,
                  croquis, fotos e os arquivos que tiver disponíveis.
                </p>
              </div>

              <div className="flex flex-col bg-surface p-7 sm:p-8">
                <span className="font-mono text-[12.5px] font-semibold text-gold tabular-nums">
                  Etapa 2
                </span>
                <h3 className="mt-4 font-display text-[19px] font-bold leading-snug text-white">
                  <span className="text-gold-hover">Eu analiso</span> a sua obra
                </h3>
                <p className="mt-3 text-[15px] leading-[1.68] text-steel-muted">
                  Eu verifico as características informadas, os parâmetros de
                  vento da região e as referências compatíveis com o seu caso.
                </p>
              </div>

              <div className="flex flex-col bg-surface p-7 sm:p-8">
                <span className="font-mono text-[12.5px] font-semibold text-gold tabular-nums">
                  Etapa 3
                </span>
                <h3 className="mt-4 font-display text-[19px] font-bold leading-snug text-white">
                  <span className="text-gold-hover">Eu te entrego</span> o
                  relatório
                </h3>
                <p className="mt-3 text-[15px] leading-[1.68] text-steel-muted">
                  Eu preparo um relatório personalizado em PDF com o peso
                  previsto da estrutura, o consumo previsto de aço por metro
                  quadrado e o custo previsto do material.
                </p>
              </div>
            </div>

            {/* Caixa visual em dourado escuro com borda amarela */}
            <div className="mt-10 rounded-sm border border-gold bg-gold-dark px-6 py-8 text-center sm:px-10 sm:py-10">
              <div className="flex flex-col items-center justify-center gap-2 font-display text-[clamp(1.25rem,2.4vw,1.75rem)] font-bold leading-snug text-white sm:flex-row sm:gap-4">
                <span>Você me encaminha os dados.</span>
                <span aria-hidden="true" className="hidden text-gold sm:inline">
                  ·
                </span>
                <span className="text-gold-hover">Eu analiso.</span>
                <span aria-hidden="true" className="hidden text-gold sm:inline">
                  ·
                </span>
                <span>
                  <span className="text-gold-hover">Eu te entrego</span> o
                  relatório.
                </span>
              </div>
            </div>
          </Reveal>
        </section>

        {/* SEÇÃO O QUE VOCÊ RECEBE */}
        <section className="border-b border-steel-border bg-surface">
          <Reveal className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
            <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-6">
                <h2 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-[1.14] tracking-[-0.02em] text-white">
                  O que eu entrego para você
                </h2>
                <p className="mt-4 max-w-[54ch] text-[15.5px] leading-[1.7] text-steel-muted">
                  Você recebe uma{' '}
                  <span className="font-medium text-steel-light">
                    análise preliminar
                  </span>{' '}
                  clara, reunindo o peso previsto e o consumo previsto para
                  apoiar a formação do seu preço.
                </p>

                <ul className="mt-8 divide-y divide-steel-border border-t border-b border-steel-border">
                  {DELIVERABLES.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-4 py-4 text-[16px] font-medium text-[#F4F5F7]"
                    >
                      <Check
                        className="h-[18px] w-[18px] shrink-0 text-gold"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-6">
                <ReportOverviewSchematic />
              </div>
            </div>
          </Reveal>
        </section>

        {/* SEÇÃO QUEM SOU EU */}
        <section className="border-b border-steel-border bg-obsidian">
          <Reveal className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="mx-auto w-full max-w-[400px] lg:col-span-5 lg:max-w-none">
                <MediaFrame
                  src={ASSETS.lucasPhotoUrl}
                  alt="Lucas Leopoldo, engenheiro mecânico"
                  aspectClass="aspect-[3/4]"
                  objectPositionClass="object-top"
                  fallbackKind="portrait"
                  fallbackLabel="Espaço reservado para a foto profissional de Lucas Leopoldo."
                />
              </div>

              <div className="lg:col-span-7">
                <h2 className="font-display text-[clamp(1.75rem,3vw,2.45rem)] font-bold leading-[1.14] tracking-[-0.02em] text-white">
                  Quem sou eu?
                </h2>
                <p className="mt-2 font-display text-[17px] font-semibold text-gold-hover sm:text-[18px]">
                  De Porto Velho, Rondônia, para os grandes projetos industriais
                </p>

                <div className="mt-6 max-w-[62ch] space-y-4 text-[15.5px] leading-[1.75] text-steel-light sm:text-[16px]">
                  <p>
                    Eu sempre fui apaixonado por matemática, ciências aplicadas
                    e resolução de problemas. Desde cedo, eu gostava de entender
                    como as coisas funcionavam e encontrar soluções para
                    problemas difíceis.
                  </p>
                  <p>
                    Por causa dessa paixão, tomei uma decisão importante. Saí de
                    Porto Velho, onde estavam minha família e toda a minha
                    história, e me mudei para Mato Grosso para cursar Engenharia
                    Mecânica em uma universidade federal.
                  </p>
                  <p>
                    Eu sabia que não seria simples começar uma nova vida longe
                    de casa, mas queria seguir o caminho que realmente fazia
                    sentido para mim.
                  </p>
                  <p>
                    Durante a faculdade, participei do projeto Aerodesign, uma
                    equipe que construía aviões não tripulados. Trabalhei na
                    área de estruturas e comecei a estudar, na prática, como uma
                    estrutura suporta esforços, como os materiais se comportam e
                    como cada decisão de projeto influencia o resultado final.
                  </p>
                  <p>
                    Foi ali que eu me apaixonei de verdade por estruturas
                    metálicas, resistência dos materiais e projetos mecânicos.
                  </p>
                  <p>
                    Depois da faculdade, comecei minha jornada profissional na
                    Havro. Mais tarde, consegui chegar ao cargo que sempre busquei
                    como projetista em uma empresa de grande porte do setor
                    sucroenergético.
                  </p>
                  <p>
                    Hoje trabalho com estruturas metálicas, tubulações,
                    suportes, equipamentos e grandes projetos industriais.
                  </p>
                  <p className="text-white">
                    O Mapa da Sua Obra nasceu dessa trajetória. Você me
                    encaminha os dados da sua obra,{' '}
                    <span className="font-semibold text-gold-hover">
                      eu analiso
                    </span>{' '}
                    as informações e{' '}
                    <span className="font-semibold text-gold-hover">
                      te entrego
                    </span>{' '}
                    um material para ajudar você a tomar uma decisão melhor
                    antes de fechar negócio.
                  </p>
                </div>

                <div className="mt-8 border-t border-steel-border pt-6">
                  <p className="font-display text-[17px] font-bold text-white">
                    Lucas Leopoldo
                  </p>
                  <p className="mt-1 text-[13.5px] text-steel-muted">
                    Engenheiro Mecânico · LL Engenharia – Projetos Industriais
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </section>

        {/* SEÇÃO PARA QUEM É */}
        <section className="border-b border-steel-border bg-surface">
          <Reveal className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-5">
                <h2 className="font-display text-[clamp(1.7rem,2.9vw,2.35rem)] font-bold leading-[1.16] tracking-[-0.02em] text-white">
                  Eu criei este serviço para ajudar você que
                </h2>
              </div>

              <div className="lg:col-span-7">
                <ul className="divide-y divide-steel-border border-t border-b border-steel-border">
                  {TARGET_AUDIENCE.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-4 py-4 text-[16px] leading-snug text-steel-light"
                    >
                      <span
                        aria-hidden="true"
                        className="h-[2px] w-4 shrink-0 bg-gold"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </section>

        {/* SEÇÃO DA OFERTA (fundo preto com área visual separada para os bônus) */}
        <section id="oferta" className="border-b border-steel-border bg-obsidian">
          <Reveal className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
            <div className="max-w-[68ch]">
              <h2 className="font-display text-[clamp(1.8rem,3.1vw,2.55rem)] font-bold leading-[1.12] tracking-[-0.02em] text-white">
                Eu vou analisar a sua obra para você.
              </h2>
              <p className="mt-4 text-[16px] leading-[1.72] text-steel-light">
                Você me encaminha os dados da obra.{' '}
                <span className="font-semibold text-gold-hover">
                  Eu analiso
                </span>{' '}
                as informações e{' '}
                <span className="font-semibold text-gold-hover">
                  te entrego
                </span>{' '}
                um relatório personalizado para apoiar o seu orçamento.
              </p>
            </div>

            {/* Itens principais da entrega */}
            <ul className="mt-8 divide-y divide-steel-border border-t border-b border-steel-border">
              {OFFER_MAIN_ITEMS.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3.5 py-4 text-[16px] font-medium leading-relaxed text-[#F4F5F7]"
                >
                  <Check
                    className="mt-1 h-[18px] w-[18px] shrink-0 text-gold"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {/* Área visual separada para os bônus */}
            <div className="mt-12 rounded-sm border border-gold/55 bg-gold-dark/60 p-6 sm:p-8 lg:p-10">
              <div className="mb-8 flex flex-col gap-2">
                <h3 className="inline-flex items-center gap-2 font-display text-[clamp(1.4rem,2.4vw,1.9rem)] font-bold tracking-[-0.015em] text-gold-hover">
                  <span aria-hidden="true">🎁</span>
                  <span>Bônus de lançamento</span>
                </h3>
              </div>

              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
                {/* Bônus 1 — cartão separado */}
                <div className="flex flex-col rounded-sm border border-gold/45 bg-obsidian p-6 sm:p-8 lg:col-span-5">
                  <p className="font-mono text-[12px] font-semibold tracking-wide text-gold">
                    Bônus 1
                  </p>
                  <h4 className="mt-3 font-display text-[20px] font-bold leading-snug text-gold-hover sm:text-[21px]">
                    <span aria-hidden="true" className="mr-1.5">
                      🎁
                    </span>
                    Conversa particular comigo pelo WhatsApp
                  </h4>
                  <p className="mt-4 text-[15.5px] leading-[1.72] text-steel-light">
                    Depois que{' '}
                    <span className="font-medium text-gold-hover">
                      eu te entregar
                    </span>{' '}
                    o relatório, você poderá conversar diretamente comigo pelo
                    WhatsApp para entender melhor os resultados da sua obra.
                  </p>
                </div>

                {/* Bônus 2 — cartão separado */}
                <div className="flex flex-col rounded-sm border border-gold/45 bg-obsidian p-6 sm:p-8 lg:col-span-7">
                  <p className="font-mono text-[12px] font-semibold tracking-wide text-gold">
                    Bônus 2
                  </p>
                  <h4 className="mt-3 font-display text-[20px] font-bold leading-snug text-gold-hover sm:text-[21px]">
                    <span aria-hidden="true" className="mr-1.5">
                      🎁
                    </span>
                    Modelo 3D interativo da sua estrutura
                  </h4>
                  <div className="mt-4 space-y-3 text-[15.5px] leading-[1.72] text-steel-light">
                    <p>
                      Eu preparo um modelo 3D personalizado em barras com base
                      nas medidas e características que você me enviar.
                    </p>
                    <p>
                      Você recebe acesso a uma página exclusiva da sua obra,
                      onde poderá girar a estrutura, aproximar a imagem e
                      utilizar essa representação na apresentação da sua
                      proposta.
                    </p>
                  </div>

                  <div className="mt-6">
                    <Model3DPreview />
                  </div>

                  <ul className="mt-6 grid grid-cols-1 gap-x-6 gap-y-2.5 border-t border-steel-border pt-5 text-[14.5px] leading-relaxed text-[#F4F5F7] sm:grid-cols-2">
                    {MODEL_3D_ITEMS.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check
                          className="mt-1 h-4 w-4 shrink-0 text-gold"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Bloco de preço e botão principal */}
            <div className="mt-10 overflow-hidden rounded-sm border border-steel-border border-t-2 border-t-gold bg-surface p-7 sm:p-10">
              <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
                <div>
                  <p className="font-mono text-[clamp(2.75rem,5vw,3.65rem)] font-semibold leading-none tracking-tight text-gold-hover tabular-nums">
                    {OFFER.price}
                  </p>
                  <div className="mt-3 space-y-0.5 text-[15px]">
                    <p className="text-steel-light">Pagamento único.</p>
                    <p className="font-medium text-gold-hover">
                      Uma obra por compra.
                    </p>
                  </div>
                </div>

                <div className="w-full md:w-auto md:min-w-[320px]">
                  <CheckoutButton
                    label="QUERO O MAPA DA MINHA OBRA"
                    size="lg"
                    fullWidth
                  />
                </div>
              </div>
            </div>
          </Reveal>
        </section>

        {/* SEÇÃO DEPOIS DA COMPRA */}
        <section className="border-b border-steel-border bg-surface">
          <Reveal className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-5">
                <h2 className="font-display text-[clamp(1.7rem,2.9vw,2.35rem)] font-bold leading-[1.16] tracking-[-0.02em] text-white">
                  Depois da compra, você vai fazer o seguinte
                </h2>
              </div>

              <div className="lg:col-span-7">
                <ol className="divide-y divide-steel-border border-t border-b border-steel-border">
                  {AFTER_PURCHASE_STEPS.map((step, index) => (
                    <li
                      key={step}
                      className="flex items-baseline gap-5 py-4 text-[15.5px] leading-relaxed text-steel-light sm:text-[16px]"
                    >
                      <span className="font-mono text-[13px] font-semibold text-gold tabular-nums shrink-0">
                        {index + 1}.
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </Reveal>
        </section>

        {/* PERGUNTAS FREQUENTES */}
        <section className="border-b border-steel-border bg-obsidian">
          <Reveal className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-4">
                <h2 className="font-display text-[clamp(1.7rem,2.7vw,2.25rem)] font-bold leading-[1.15] tracking-[-0.02em] text-white">
                  Perguntas frequentes
                </h2>
              </div>
              <div className="lg:col-span-8">
                <FaqAccordion />
              </div>
            </div>
          </Reveal>
        </section>
      </main>

      {/* RODAPÉ */}
      <footer className="bg-surface">
        <div className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-10 md:flex-row md:items-start">
            <div>
              <BrandMark />
              <div className="mt-5 space-y-1 text-[14px] text-steel-muted">
                <p className="font-medium text-steel-light">
                  LL Engenharia – Projetos Industriais
                </p>
                <p>Lucas Leopoldo</p>
                <p>Engenheiro Mecânico</p>
              </div>
            </div>

            <div>
              <p className="text-[12.5px] font-medium tracking-wide text-steel-muted">
                Meus contatos
              </p>
              <ul className="mt-4 grid grid-cols-1 gap-x-10 gap-y-4 sm:grid-cols-2">
                {SOCIAL_LINKS.map((link) => (
                  <li key={link.id}>
                    <a
                      href={link.href}
                      target={link.id === 'email' ? undefined : '_blank'}
                      rel={link.id === 'email' ? undefined : 'noopener noreferrer'}
                      className="group inline-flex min-h-[44px] items-center gap-3 text-left transition-colors duration-150"
                    >
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-steel-border bg-obsidian transition-colors group-hover:border-gold/60">
                        {getSocialIcon(link.id)}
                      </span>
                      <span className="flex flex-col leading-tight">
                        <span className="text-[13px] font-semibold text-white transition-colors group-hover:text-gold-hover">
                          {link.label}
                        </span>
                        <span className="mt-0.5 text-[13px] text-steel-muted transition-colors group-hover:text-steel-light">
                          {link.detail}
                        </span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-10 border-t border-steel-border pt-6 text-[12.5px] text-steel-muted">
            <p>
              © {new Date().getFullYear()} LL Engenharia – Projetos Industriais.
              Todos os direitos reservados.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
