/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {Check, FileText, Instagram, Linkedin, Mail, MessageCircle, X} from 'lucide-react';
import {useEffect, useState} from 'react';
import {BrandMark} from './components/BrandMark';
import {CheckoutButton} from './components/CheckoutButton';
import {FaqAccordion} from './components/FaqAccordion';
import {Header} from './components/Header';
import {MediaFrame} from './components/MediaFrame';
import {ReportOverviewSchematic} from './components/ReportOverviewSchematic';
import {ASSETS, HOTMART_CHECKOUT_URL, OFFER, SOCIAL_LINKS} from './config/siteConfig';

const PROBLEMS = [
  {
    index: '01',
    title: 'Peso da estrutura calculado abaixo do necessário',
  },
  {
    index: '02',
    title: 'Custo do material maior que o previsto',
  },
  {
    index: '03',
    title: 'Desconto concedido sem saber o limite da margem',
  },
];

const STEPS = [
  {
    number: '1',
    title: 'Você envia os dados da obra',
    description:
      'Após a compra na Hotmart, você acessa o formulário e informa as medidas, croqui, imagens ou arquivos disponíveis.',
  },
  {
    number: '2',
    title: 'A LL Engenharia analisa as informações',
    description:
      'Avaliação técnica das características da estrutura, localização, ação do vento e referências compatíveis do portfólio.',
  },
  {
    number: '3',
    title: 'Você recebe um relatório personalizado em PDF',
    description:
      'Entrega em até 48 horas após o recebimento completo das informações, com os dados organizados para apoiar o seu orçamento.',
  },
];

const DELIVERABLES = [
  'Peso previsto da estrutura',
  'Consumo de aço por metro quadrado',
  'Custo previsto do aço',
  'Análise das medidas da obra',
  'Consideração da localização e do vento',
  'Observações sobre os fatores que podem alterar o peso',
  'Relatório personalizado em PDF',
];

const TARGET_AUDIENCE = [
  'Você trabalha com estruturas metálicas',
  'Você fabrica ou monta galpões',
  'Você é serralheiro ou metalúrgico',
  'Você trabalha em uma construtora',
  'Você precisa passar um orçamento antes de ter o projeto completo',
  'Você quer reduzir o risco de errar o peso da estrutura',
];

const OFFER_INCLUDES = [
  'Análise de uma obra',
  'Relatório personalizado',
  'Peso previsto da estrutura',
  'Consumo previsto em kg/m²',
  'Entrega em até 48 horas após o envio completo das informações',
  'Bônus: tira-dúvidas direto com Lucas Leopoldo pelo WhatsApp',
];

const METHOD_TERMS = [
  {
    label: 'Peso previsto',
    detail: 'Estimativa preliminar compatível com os dados enviados antes do detalhamento executivo.',
  },
  {
    label: 'Consumo previsto',
    detail: 'Referência de consumo em kg/m² considerando o porte e as características informadas.',
  },
  {
    label: 'Análise preliminar',
    detail: 'Apoio técnico para formação de preço e verificação de margem antes de fechar negócio.',
  },
];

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
  const [showCheckoutNotice, setShowCheckoutNotice] = useState(false);

  useEffect(() => {
    if (!showCheckoutNotice) {
      return;
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setShowCheckoutNotice(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [showCheckoutNotice]);

  return (
    <div id="topo" className="min-h-screen bg-obsidian text-[#F4F5F7]">
      {/* 1. Cabeçalho */}
      <Header onUnconfiguredCheckout={() => setShowCheckoutNotice(true)} />

      <main>
        {/* 2. Seção principal (Hero) */}
        <section className="relative border-b border-steel-border bg-obsidian">
          <div className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
            <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="flex flex-col justify-center lg:col-span-6">
                <p className="mb-4 text-[13px] font-medium tracking-wide text-gold">
                  O Mapa da Sua Obra
                  <span className="mx-2 text-steel-strong" aria-hidden="true">
                    ·
                  </span>
                  <span className="text-steel-muted">Análise preliminar de estruturas metálicas</span>
                </p>

                <h1 className="font-display text-[clamp(2rem,3.6vw,3.15rem)] font-bold leading-[1.08] tracking-[-0.025em] text-white">
                  Você pode estar passando um orçamento errado para o seu cliente.
                </h1>

                <p className="mt-5 max-w-[46ch] font-display text-[19px] font-semibold leading-[1.35] text-steel-light sm:text-[21px]">
                  Descubra quanto aço sua obra pode consumir antes de fechar negócio.
                </p>

                <p className="mt-4 max-w-[54ch] text-[15.5px] leading-[1.7] text-steel-muted sm:text-[16px]">
                  Um erro no peso da estrutura pode comprometer todo o lucro da obra. Com O Mapa da Sua Obra, você envia os dados da construção e recebe uma análise personalizada para usar no seu orçamento preliminar.
                </p>

                <div className="mt-8 flex flex-col items-start gap-4">
                  <CheckoutButton
                    label="QUERO ANALISAR MINHA OBRA"
                    size="lg"
                    onUnconfiguredClick={() => setShowCheckoutNotice(true)}
                  />
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] text-steel-muted">
                    <span>{OFFER.scopeLine}</span>
                    <span className="text-steel-strong" aria-hidden="true">
                      ·
                    </span>
                    <span>{OFFER.deliveryLine}</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col justify-center lg:col-span-6">
                <MediaFrame
                  src={ASSETS.galpaoImageUrl}
                  alt="Estrutura metálica de galpão industrial em perfil de alma cheia"
                  aspectClass="aspect-[16/10] lg:h-full lg:min-h-[380px] lg:aspect-auto"
                  fallbackKind="structure"
                  fallbackLabel="Espaço reservado para a foto do galpão de alma cheia do portfólio da LL Engenharia."
                />
              </div>
            </div>
          </div>
        </section>

        {/* 3. Seção do problema */}
        <section className="border-b border-steel-border bg-surface">
          <div className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-5">
                <h2 className="font-display text-[clamp(1.65rem,2.7vw,2.35rem)] font-bold leading-[1.16] tracking-[-0.02em] text-white">
                  Você sabe exatamente quanto aço essa obra vai consumir?
                </h2>
                <p className="mt-5 max-w-[52ch] text-[15.5px] leading-[1.7] text-steel-light">
                  Muitos orçamentos são feitos com base em uma aproximação rápida. Quando o peso real fica acima do previsto, o prejuízo aparece na compra do material, na fabricação e na montagem.
                </p>
              </div>

              <div className="lg:col-span-7">
                <div className="divide-y divide-steel-border border-t border-b border-steel-border">
                  {PROBLEMS.map((problem) => (
                    <div
                      key={problem.index}
                      className="flex items-baseline gap-5 py-6 sm:gap-7 sm:py-7"
                    >
                      <span className="font-mono text-[13px] font-semibold text-gold tabular-nums shrink-0">
                        {problem.index}
                      </span>
                      <p className="font-display text-[19px] font-semibold leading-snug text-white sm:text-[21px]">
                        {problem.title}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Seção da solução */}
        <section id="como-funciona" className="scroll-mt-0 border-b border-steel-border bg-obsidian">
          <div className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
            <div className="max-w-[66ch]">
              <p className="text-[13px] font-medium tracking-wide text-gold">
                Como funciona
              </p>
              <h2 className="mt-3 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-[1.14] tracking-[-0.02em] text-white">
                O Mapa da Sua Obra
              </h2>
              <p className="mt-5 text-[16px] leading-[1.72] text-steel-light">
                Você envia os dados principais da obra. A LL Engenharia analisa as medidas, o tipo de cobertura, as características da estrutura, a localização e a ação do vento na região.
              </p>
              <p className="mt-4 text-[15.5px] leading-[1.72] text-steel-muted">
                A análise também pode ser comparada com projetos reais de galpões do portfólio da LL Engenharia, quando houver uma referência compatível.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-px border border-steel-border bg-steel-border md:grid-cols-3">
              {STEPS.map((step) => (
                <div key={step.number} className="flex flex-col bg-surface p-7 sm:p-8">
                  <span className="font-mono text-[13px] font-semibold text-gold tabular-nums">
                    Etapa {step.number}
                  </span>
                  <h3 className="mt-4 font-display text-[19px] font-bold leading-snug text-white">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.68] text-steel-muted">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Seção do que o cliente recebe */}
        <section id="o-que-voce-recebe" className="scroll-mt-0 border-b border-steel-border bg-surface">
          <div className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
            <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-6">
                <p className="text-[13px] font-medium tracking-wide text-gold">
                  Conteúdo da análise
                </p>
                <h2 className="mt-3 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-[1.14] tracking-[-0.02em] text-white">
                  O que você recebe
                </h2>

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

                <div className="mt-7 flex items-center gap-2.5 text-[13.5px] text-steel-muted">
                  <FileText className="h-4 w-4 shrink-0 text-steel-light" aria-hidden="true" />
                  <span>{OFFER.deliveryLine}</span>
                </div>
              </div>

              <div className="lg:col-span-6">
                <ReportOverviewSchematic />
              </div>
            </div>
          </div>
        </section>

        {/* 6. Seção do diferencial */}
        <section className="border-b border-steel-border bg-obsidian">
          <div className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-7">
                <p className="text-[13px] font-medium tracking-wide text-gold">
                  Critério técnico
                </p>
                <h2 className="mt-3 font-display text-[clamp(1.7rem,2.9vw,2.45rem)] font-bold leading-[1.14] tracking-[-0.02em] text-white">
                  A análise é feita por uma pessoa que conhece a indústria.
                </h2>
                <p className="mt-5 max-w-[60ch] text-[16px] leading-[1.72] text-steel-light">
                  A análise não é apenas o resultado de um programa automático. Os dados da obra são revisados considerando as características informadas, a experiência em projetos industriais e as referências disponíveis no portfólio da LL Engenharia.
                </p>
              </div>

              <div className="flex flex-col justify-end lg:col-span-5">
                <div className="divide-y divide-steel-border border-t border-b border-steel-border">
                  {METHOD_TERMS.map((term) => (
                    <div key={term.label} className="py-4">
                      <h3 className="font-display text-[15px] font-bold text-white">
                        {term.label}
                      </h3>
                      <p className="mt-1 text-[14px] leading-relaxed text-steel-muted">
                        {term.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 7. Seção sobre Lucas */}
        <section id="quem-analisa" className="scroll-mt-0 border-b border-steel-border bg-surface">
          <div className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="mx-auto w-full max-w-[400px] lg:col-span-5 lg:max-w-none">
                <MediaFrame
                  src={ASSETS.lucasPhotoUrl}
                  alt="Lucas Leopoldo, engenheiro mecânico da LL Engenharia, em ambiente industrial"
                  aspectClass="aspect-[3/4]"
                  objectPositionClass="object-top"
                  fallbackKind="portrait"
                  fallbackLabel="Espaço reservado para a foto profissional de Lucas Leopoldo em ambiente industrial."
                />
              </div>

              <div className="lg:col-span-7">
                <p className="text-[13px] font-medium tracking-wide text-gold">
                  Responsável pela análise
                </p>
                <h2 className="mt-3 font-display text-[clamp(1.75rem,3vw,2.45rem)] font-bold leading-[1.14] tracking-[-0.02em] text-white">
                  Quem vai analisar a sua obra?
                </h2>

                <div className="mt-6 max-w-[60ch] space-y-4 text-[15.5px] leading-[1.75] text-steel-light sm:text-[16px]">
                  <p>
                    Meu nome é Lucas Leopoldo. Sou engenheiro mecânico, pai de três crianças e trabalho com projetos industriais, estruturas metálicas, tubulações, fabricação e montagem.
                  </p>
                  <p>
                    Minha experiência começou dentro da indústria, acompanhando medições, fabricação, soldagem, montagem e instalação de equipamentos.
                  </p>
                  <p>
                    Ao longo dessa trajetória, percebi como um orçamento pode perder dinheiro quando o peso da estrutura é calculado abaixo do necessário.
                  </p>
                  <p>
                    Foi por isso que criei O Mapa da Sua Obra. Quero ajudar profissionais e empresas a tomar decisões melhores antes de passar um preço ao cliente.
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
          </div>
        </section>

        {/* 8. Seção para quem é */}
        <section className="border-b border-steel-border bg-obsidian">
          <div className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-5">
                <p className="text-[13px] font-medium tracking-wide text-gold">
                  Perfil indicado
                </p>
                <h2 className="mt-3 font-display text-[clamp(1.7rem,2.9vw,2.35rem)] font-bold leading-[1.16] tracking-[-0.02em] text-white">
                  Este serviço é para você se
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
          </div>
        </section>

        {/* 9. Seção de limite do serviço */}
        <section className="border-b border-steel-border bg-surface">
          <div className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
            <div className="rounded-sm border border-steel-strong/80 bg-obsidian p-7 sm:p-10">
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start lg:gap-10">
                <div className="lg:col-span-4">
                  <p className="text-[12.5px] font-medium tracking-wide text-steel-muted">
                    Escopo e transparência
                  </p>
                  <h2 className="mt-2 font-display text-[22px] font-bold leading-snug text-white sm:text-[24px]">
                    O que você precisa saber
                  </h2>
                </div>
                <div className="space-y-4 text-[15.5px] leading-[1.72] text-steel-light lg:col-span-8">
                  <p>
                    O produto inclui a análise de uma obra por compra. O relatório é destinado ao orçamento preliminar e não substitui o projeto estrutural executivo, o detalhamento para fabricação ou a responsabilidade técnica da obra.
                  </p>
                  <p className="text-steel-muted">
                    Para analisar outra obra, será necessária uma nova compra.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Bônus incluído */}
        <section className="border-b border-steel-border bg-obsidian">
          <div className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
            <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-6">
                <p className="inline-flex items-center gap-2 text-[13px] font-medium tracking-wide text-gold">
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Bônus incluído</span>
                </p>
                <h2 className="mt-3 font-display text-[clamp(1.65rem,2.7vw,2.25rem)] font-bold leading-[1.16] tracking-[-0.02em] text-white">
                  Tire suas dúvidas diretamente comigo pelo WhatsApp
                </h2>
                <p className="mt-4 max-w-[54ch] text-[15.5px] leading-[1.72] text-steel-light">
                  Além do relatório personalizado em PDF, você conta com um canal direto pelo WhatsApp para tirar dúvidas sobre os resultados da análise preliminar e conversar sobre os fatores que influenciam o consumo previsto de aço da sua obra.
                </p>
              </div>

              <div className="lg:col-span-6">
                <ul className="divide-y divide-steel-border border-t border-b border-steel-border">
                  <li className="flex items-start gap-4 py-4 text-[15.5px] leading-relaxed text-steel-light">
                    <Check className="mt-1 h-[18px] w-[18px] shrink-0 text-gold" aria-hidden="true" />
                    <span>Contato direto com Lucas Leopoldo, sem intermediários</span>
                  </li>
                  <li className="flex items-start gap-4 py-4 text-[15.5px] leading-relaxed text-steel-light">
                    <Check className="mt-1 h-[18px] w-[18px] shrink-0 text-gold" aria-hidden="true" />
                    <span>Esclarecimento de dúvidas sobre o relatório entregue e as observações técnicas</span>
                  </li>
                  <li className="flex items-start gap-4 py-4 text-[15.5px] leading-relaxed text-steel-light">
                    <Check className="mt-1 h-[18px] w-[18px] shrink-0 text-gold" aria-hidden="true" />
                    <span>Mais clareza na hora de montar o preço e negociar com o seu cliente</span>
                  </li>
                </ul>
                <p className="mt-4 text-[13px] text-steel-muted">
                  Incluído sem custo adicional na análise da sua obra. O contato é referente à obra analisada.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 10. Seção da oferta */}
        <section id="oferta" className="scroll-mt-0 border-b border-steel-border bg-surface">
          <div className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
            <div className="overflow-hidden rounded-sm border border-steel-border border-t-2 border-t-gold bg-obsidian">
              <div className="grid grid-cols-1 lg:grid-cols-12">
                <div className="p-7 sm:p-10 lg:col-span-7 lg:p-12">
                  <p className="text-[13px] font-medium tracking-wide text-gold">
                    {OFFER.productName}
                  </p>
                  <h2 className="mt-3 font-display text-[clamp(1.7rem,2.9vw,2.4rem)] font-bold leading-[1.14] tracking-[-0.02em] text-white">
                    Descubra quanto aço sua obra pode consumir
                  </h2>
                  <p className="mt-4 max-w-[50ch] text-[15.5px] leading-[1.7] text-steel-light">
                    Envie os dados da sua obra e receba um relatório personalizado em PDF.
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
                  <p className="text-[13px] font-medium text-steel-muted">
                    Valor por obra analisada
                  </p>
                  <p className="mt-2 font-mono text-[clamp(2.5rem,4.5vw,3.35rem)] font-semibold leading-none tracking-tight text-white tabular-nums">
                    {OFFER.price}
                  </p>
                  <p className="mt-3 text-[13.5px] text-steel-muted">
                    Pagamento único · Uma obra por compra
                  </p>

                  <div className="mt-8">
                    <CheckoutButton
                      label="QUERO O MAPA DA MINHA OBRA"
                      size="lg"
                      fullWidth
                      onUnconfiguredClick={() => setShowCheckoutNotice(true)}
                    />
                  </div>

                  <p className="mt-4 text-[12.5px] leading-relaxed text-steel-muted">
                    Você será direcionado ao checkout da Hotmart. Após a confirmação, você receberá acesso ao formulário técnico para envio dos dados da obra.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 11. Perguntas frequentes */}
        <section
          id="perguntas-frequentes"
          className="scroll-mt-0 border-b border-steel-border bg-obsidian"
        >
          <div className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-4">
                <p className="text-[13px] font-medium tracking-wide text-gold">
                  Dúvidas comuns
                </p>
                <h2 className="mt-3 font-display text-[clamp(1.7rem,2.7vw,2.25rem)] font-bold leading-[1.15] tracking-[-0.02em] text-white">
                  Perguntas frequentes
                </h2>
                <p className="mt-4 text-[15px] leading-[1.68] text-steel-muted">
                  Informações objetivas sobre o funcionamento da análise preliminar e entrega do relatório.
                </p>
              </div>
              <div className="lg:col-span-8">
                <FaqAccordion />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 12. Rodapé */}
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
                Canais de contato
              </p>
              <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
                {SOCIAL_LINKS.map((link) => (
                  <li key={link.id}>
                    <a
                      href={link.href}
                      target={link.id === 'email' ? undefined : '_blank'}
                      rel={link.id === 'email' ? undefined : 'noopener noreferrer'}
                      className="inline-flex min-h-[40px] items-center gap-2 text-[14px] font-medium text-steel-light transition-colors duration-150 hover:text-gold"
                    >
                      {getSocialIcon(link.id)}
                      <span>{link.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-10 border-t border-steel-border pt-6 text-[12.5px] text-steel-muted">
            <p>© {new Date().getFullYear()} LL Engenharia – Projetos Industriais. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>

      {/* Aviso discreto exibido apenas enquanto HOTMART_CHECKOUT_URL estiver com o valor de exemplo */}
      {showCheckoutNotice && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="checkout-notice-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
          onClick={() => setShowCheckoutNotice(false)}
        >
          <div
            className="w-full max-w-md rounded-sm border border-steel-strong bg-surface p-6 sm:p-7"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <h2
                id="checkout-notice-title"
                className="font-display text-[19px] font-bold text-white"
              >
                Link da Hotmart ainda não configurado
              </h2>
              <button
                type="button"
                onClick={() => setShowCheckoutNotice(false)}
                aria-label="Fechar aviso"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-steel-border text-steel-muted transition-colors hover:border-steel-strong hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <p className="mt-3 text-[14.5px] leading-relaxed text-steel-light">
              Este botão está conectado à variável{' '}
              <code className="rounded-sm bg-obsidian px-1.5 py-0.5 font-mono text-[12.5px] text-gold">
                HOTMART_CHECKOUT_URL
              </code>
              . Substitua o valor provisório pelo endereço real do checkout para ativar o redirecionamento.
            </p>
            <div className="mt-4 rounded-sm border border-steel-border bg-obsidian px-3.5 py-2.5 font-mono text-[12px] text-steel-muted break-all">
              {HOTMART_CHECKOUT_URL}
            </div>
            <button
              type="button"
              onClick={() => setShowCheckoutNotice(false)}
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
