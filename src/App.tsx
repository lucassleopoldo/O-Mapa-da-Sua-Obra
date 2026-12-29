/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  Check,
  Clock,
  Instagram,
  Linkedin,
  Mail,
  MessageCircle,
  X,
} from 'lucide-react';
import {type MouseEvent, useEffect, useState} from 'react';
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
  isLinkConfigured,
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

const BONUS_1_ITEMS = [
  'Contato direto comigo',
  'Explicação dos resultados da análise',
  'Orientação sobre os dados apresentados',
];

const MODEL_3D_BENEFITS = [
  'Modelo personalizado com as medidas informadas',
  'Estrutura representada em barras',
  'Página exclusiva para visualizar o modelo',
  'Visualização interativa em 3D',
  'Possibilidade de girar e aproximar a estrutura',
  'Recurso para apresentar melhor a proposta ao seu cliente',
];

const TARGET_AUDIENCE = [
  'Trabalha com estruturas metálicas',
  'Fabrica ou monta galpões',
  'É serralheiro ou metalúrgico',
  'Trabalha em uma construtora',
  'Precisa passar um orçamento antes de ter o projeto completo',
  'Quer reduzir o risco de errar o peso da estrutura',
];

const OFFER_INCLUDES = [
  'Análise de uma obra',
  'Relatório personalizado em PDF',
  'Logo da sua empresa no relatório',
  'Conversa particular comigo pelo WhatsApp',
  'Modelo 3D interativo da sua estrutura',
  'Entrega em até 48 horas depois que eu receber todos os dados',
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

interface NoticeState {
  title: string;
  variableName: string;
  currentValue: string;
}

function getSocialIcon(id: (typeof SOCIAL_LINKS)[number]['id']) {
  switch (id) {
    case 'instagram':
      return <Instagram className="h-4 w-4 shrink-0" aria-hidden="true" />;
    case 'linkedin':
      return <Linkedin className="h-4 w-4 shrink-0" aria-hidden="true" />;
    case 'whatsapp':
      return <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />;
    case 'email':
      return <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />;
  }
}

export default function App() {
  const [notice, setNotice] = useState<NoticeState | null>(null);

  useEffect(() => {
    if (!notice) {
      return;
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setNotice(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [notice]);

  const handleSocialClick = (
    event: MouseEvent<HTMLAnchorElement>,
    link: (typeof SOCIAL_LINKS)[number],
  ) => {
    if (!isLinkConfigured(link.rawValue)) {
      event.preventDefault();
      setNotice({
        title: `Link de ${link.label} ainda não configurado`,
        variableName: link.varName,
        currentValue: link.rawValue,
      });
    }
  };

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

        {/* SEÇÃO BÔNUS DE LANÇAMENTO */}
        <section className="border-b border-gold/30 bg-obsidian">
          <Reveal className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
            <div className="max-w-[66ch]">
              <span className="inline-flex items-center border border-gold bg-gold-dark px-3.5 py-1.5 font-display text-[12px] font-bold tracking-[0.06em] text-gold-hover">
                BÔNUS DE LANÇAMENTO
              </span>
              <h2 className="mt-5 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-[1.14] tracking-[-0.02em] text-white">
                Além do relatório, você recebe estes bônus
              </h2>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
              {/* BÔNUS 1 */}
              <div className="flex flex-col rounded-sm border border-gold/45 bg-surface p-7 sm:p-9 lg:col-span-5">
                <p className="font-mono text-[12px] font-semibold tracking-wide text-gold">
                  BÔNUS 1
                </p>
                <h3 className="mt-3 font-display text-[22px] font-bold leading-snug text-white">
                  Conversa particular comigo pelo WhatsApp
                </h3>
                <p className="mt-4 text-[15.5px] leading-[1.7] text-steel-light">
                  Depois que{' '}
                  <span className="font-medium text-gold-hover">
                    eu te entregar
                  </span>{' '}
                  o relatório, você poderá conversar diretamente comigo pelo
                  WhatsApp para entender melhor os resultados da sua obra.
                </p>

                <ul className="mt-7 space-y-3.5 border-t border-steel-border pt-6">
                  {BONUS_1_ITEMS.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-[15px] leading-relaxed text-[#F4F5F7]"
                    >
                      <MessageCircle
                        className="mt-1 h-4 w-4 shrink-0 text-gold"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* BÔNUS 2 */}
              <div className="flex flex-col rounded-sm border border-gold/45 bg-surface p-7 sm:p-9 lg:col-span-7">
                <p className="font-mono text-[12px] font-semibold tracking-wide text-gold">
                  BÔNUS 2
                </p>
                <h3 className="mt-3 font-display text-[22px] font-bold leading-snug text-white">
                  Modelo 3D interativo da sua estrutura
                </h3>
                <div className="mt-4 space-y-3 text-[15.5px] leading-[1.7] text-steel-light">
                  <p>
                    Eu preparo um modelo 3D personalizado em barras com base nas
                    medidas e características que você me enviar.
                  </p>
                  <p>
                    Você recebe acesso a uma página exclusiva da sua obra, onde
                    poderá visualizar o modelo, girar a estrutura, aproximar a
                    imagem e utilizar essa representação na apresentação da sua
                    proposta.
                  </p>
                </div>

                <div className="mt-6">
                  <Model3DPreview />
                </div>

                <ul className="mt-6 grid grid-cols-1 gap-x-6 gap-y-2.5 border-t border-steel-border pt-5 text-[14.5px] leading-relaxed text-[#F4F5F7] sm:grid-cols-2">
                  {MODEL_3D_BENEFITS.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check
                        className="mt-1 h-4 w-4 shrink-0 text-gold"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-6 rounded-sm border border-gold/40 bg-gold-dark px-4 py-3.5 text-[14.5px] font-medium leading-relaxed text-white">
                  “Eu preparo o modelo da sua estrutura e entrego um link
                  exclusivo para você visualizar e apresentar a obra.”
                </p>

                <p className="mt-4 text-[13px] leading-relaxed text-steel-muted">
                  Trata-se de uma representação visual personalizada da
                  estrutura para apoio comercial. Não é um projeto estrutural e
                  não deve ser utilizada para fabricação ou montagem.
                </p>
              </div>
            </div>
          </Reveal>
        </section>

        {/* SEÇÃO QUEM SOU EU */}
        <section className="border-b border-steel-border bg-surface">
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
                  De Porto Velho para os grandes projetos industriais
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
                    Avro. Mais tarde, consegui chegar ao cargo que sempre busquei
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
        <section className="border-b border-steel-border bg-obsidian">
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

        {/* SEÇÃO DA OFERTA */}
        <section id="oferta" className="border-b border-steel-border bg-surface">
          <Reveal className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
            <div className="overflow-hidden rounded-sm border border-steel-border border-t-2 border-t-gold bg-obsidian">
              <div className="grid grid-cols-1 lg:grid-cols-12">
                <div className="p-7 sm:p-10 lg:col-span-7 lg:p-12">
                  <h2 className="font-display text-[clamp(1.75rem,3vw,2.45rem)] font-bold leading-[1.14] tracking-[-0.02em] text-white">
                    Eu vou analisar a sua obra para você.
                  </h2>
                  <p className="mt-4 max-w-[54ch] text-[15.5px] leading-[1.7] text-steel-light">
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

                  <ul className="mt-8 space-y-3 border-t border-steel-border pt-7">
                    {OFFER_INCLUDES.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-[15px] leading-relaxed text-steel-light"
                      >
                        <Check
                          className="mt-1 h-4 w-4 shrink-0 text-gold"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col justify-center border-t border-steel-border bg-surface-elevated p-7 sm:p-10 lg:col-span-5 lg:border-t-0 lg:border-l lg:p-12">
                  <p className="font-mono text-[clamp(2.65rem,4.8vw,3.5rem)] font-semibold leading-none tracking-tight text-gold-hover tabular-nums">
                    {OFFER.price}
                  </p>
                  <div className="mt-4 space-y-1 text-[14.5px]">
                    <p className="text-steel-light">Pagamento único.</p>
                    <p className="font-medium text-gold-hover">
                      Uma obra por compra.
                    </p>
                  </div>

                  <div className="mt-7 flex items-start gap-2.5 rounded-sm border border-gold/45 bg-gold-dark px-4 py-3 text-[13.5px] leading-relaxed text-white">
                    <Clock
                      className="mt-0.5 h-4 w-4 shrink-0 text-gold-hover"
                      aria-hidden="true"
                    />
                    <span>
                      Você pode me enviar os dados da sua obra e receber o
                      relatório em até 48 horas.
                    </span>
                  </div>

                  <div className="mt-6">
                    <CheckoutButton
                      label="QUERO O MAPA DA MINHA OBRA"
                      size="lg"
                      fullWidth
                    />
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </section>

        {/* SEÇÃO DEPOIS DA COMPRA */}
        <section className="border-b border-steel-border bg-obsidian">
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
        <section className="border-b border-steel-border bg-surface">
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
      <footer className="bg-obsidian">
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
              <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
                {SOCIAL_LINKS.map((link) => {
                  const configured = isLinkConfigured(link.rawValue);
                  return (
                    <li key={link.id}>
                      <a
                        href={configured ? link.href : '#'}
                        target={configured && link.id !== 'email' ? '_blank' : undefined}
                        rel={configured && link.id !== 'email' ? 'noopener noreferrer' : undefined}
                        onClick={(event) => handleSocialClick(event, link)}
                        className="inline-flex min-h-[40px] items-center gap-2 text-[14px] font-medium text-steel-light transition-colors duration-150 hover:text-gold"
                      >
                        {getSocialIcon(link.id)}
                        <span>{link.label}</span>
                      </a>
                    </li>
                  );
                })}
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

      {/* Aviso discreto exibido apenas enquanto uma variável ainda estiver com o texto de exemplo */}
      {notice && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="link-notice-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
          onClick={() => setNotice(null)}
        >
          <div
            className="w-full max-w-md rounded-sm border border-steel-strong bg-surface p-6 sm:p-7"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <h2
                id="link-notice-title"
                className="font-display text-[19px] font-bold text-white"
              >
                {notice.title}
              </h2>
              <button
                type="button"
                onClick={() => setNotice(null)}
                aria-label="Fechar aviso"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-steel-border text-steel-muted transition-colors hover:border-steel-strong hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <p className="mt-3 text-[14.5px] leading-relaxed text-steel-light">
              Atualize a constante{' '}
              <code className="rounded-sm bg-obsidian px-1.5 py-0.5 font-mono text-[12.5px] text-gold">
                {notice.variableName}
              </code>{' '}
              em{' '}
              <code className="rounded-sm bg-obsidian px-1.5 py-0.5 font-mono text-[12.5px] text-steel-light">
                src/config/siteConfig.ts
              </code>{' '}
              com o endereço oficial.
            </p>
            <div className="mt-4 rounded-sm border border-steel-border bg-obsidian px-3.5 py-2.5 font-mono text-[12px] text-steel-muted break-all">
              {notice.currentValue}
            </div>
            <button
              type="button"
              onClick={() => setNotice(null)}
              className="mt-6 inline-flex min-h-[44px] w-full items-center justify-center rounded-sm bg-gold px-5 py-2.5 font-display text-[14px] font-bold text-[#0B0C0E] transition-colors hover:bg-gold-hover cursor-pointer"
            >
              Entendi
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
