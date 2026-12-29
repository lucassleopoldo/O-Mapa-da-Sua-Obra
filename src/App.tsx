/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {Check, Instagram, Linkedin, Mail, MessageCircle, X} from 'lucide-react';
import {type MouseEvent, useEffect, useState} from 'react';
import {BrandMark} from './components/BrandMark';
import {CheckoutButton} from './components/CheckoutButton';
import {FaqAccordion} from './components/FaqAccordion';
import {MediaFrame} from './components/MediaFrame';
import {ReportOverviewSchematic} from './components/ReportOverviewSchematic';
import {
  ASSETS,
  HOTMART_CHECKOUT_URL,
  OFFER,
  SOCIAL_LINKS,
  isLinkConfigured,
} from './config/siteConfig';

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

const LAUNCH_BONUS_ITEMS = [
  'Relatório com a logo da empresa',
  'Uma dúvida relacionada ao relatório',
  'Atendimento direto pelo WhatsApp',
  'Orientação sobre os dados apresentados',
];

const DELIVERABLES = [
  'Peso previsto da estrutura',
  'Consumo de aço por metro quadrado',
  'Custo previsto do aço',
  'Análise das medidas da obra',
  'Consideração da localização e do vento',
  'Observações sobre os fatores que podem alterar o peso',
  'Relatório personalizado com a logo da sua empresa',
  'Arquivo final em PDF',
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

const TARGET_AUDIENCE = [
  'Você trabalha com estruturas metálicas',
  'Você fabrica ou monta galpões',
  'Você é serralheiro ou metalúrgico',
  'Você trabalha em uma construtora',
  'Você precisa passar um orçamento antes de ter o projeto completo',
  'Você quer reduzir o risco de errar o peso da estrutura',
];

const POST_PURCHASE_STEPS = [
  'O cliente compra pela Hotmart.',
  'A Hotmart libera o acesso ao produto.',
  'O cliente acessa o formulário da obra.',
  'O cliente envia medidas, croquis, imagens e arquivos.',
  'A LL Engenharia analisa os dados.',
  'O cliente recebe o relatório em PDF em até 48 horas depois do envio completo das informações.',
  'O cliente pode enviar uma dúvida relacionada ao relatório pelo WhatsApp.',
];

const OFFER_INCLUDES = [
  'Peso previsto da estrutura',
  'Consumo previsto de aço por metro quadrado',
  'Custo previsto do aço',
  'Consideração dos parâmetros de vento da região',
  'Relatório em PDF',
  'Relatório com a logo da empresa',
  'Uma dúvida relacionada ao relatório pelo WhatsApp',
  'Entrega em até 48 horas após o envio completo dos dados',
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

  const openHotmartNotice = () => {
    setNotice({
      title: 'Link de checkout ainda não configurado',
      variableName: 'HOTMART_CHECKOUT_URL',
      currentValue: HOTMART_CHECKOUT_URL,
    });
  };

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
        {/* 1. Seção principal (sem barra de navegação superior; logo discreta no conteúdo) */}
        <section className="border-b border-steel-border bg-obsidian">
          <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
            <div className="mb-8 sm:mb-10">
              <BrandMark compact />
            </div>

            <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="flex flex-col justify-center lg:col-span-6">
                <h1 className="font-display text-[clamp(2rem,3.6vw,3.15rem)] font-bold leading-[1.08] tracking-[-0.025em] text-white">
                  Você pode estar passando um orçamento errado para o seu cliente.
                </h1>

                <p className="mt-5 max-w-[46ch] font-display text-[19px] font-semibold leading-[1.35] text-steel-light sm:text-[21px]">
                  Descubra quanto aço sua obra pode consumir antes de fechar negócio.
                </p>

                <div className="mt-8 flex flex-col items-start">
                  <CheckoutButton
                    label="QUERO ANALISAR MINHA OBRA"
                    size="lg"
                    onUnconfiguredClick={openHotmartNotice}
                  />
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

        {/* 2. Seção do problema */}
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

        {/* 3. Apresentação do produto */}
        <section className="border-b border-steel-border bg-obsidian">
          <div className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
            <div className="max-w-[66ch]">
              <p className="text-[13px] font-medium tracking-wide text-gold">
                Apresentação do serviço
              </p>
              <h2 className="mt-3 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-[1.14] tracking-[-0.02em] text-white">
                O Mapa da Sua Obra
              </h2>
              <p className="mt-5 text-[16px] leading-[1.72] text-steel-light">
                Você envia os dados principais da construção. A LL Engenharia analisa as medidas, o tipo de cobertura, as características da estrutura, a localização e a ação do vento na região.
              </p>
              <p className="mt-4 text-[15.5px] leading-[1.72] text-steel-muted">
                A análise também pode ser comparada com projetos reais de galpões do portfólio da LL Engenharia, quando houver uma referência compatível.
              </p>
            </div>
          </div>
        </section>

        {/* 4. Bônus de lançamento (única seção de bônus) */}
        <section className="border-b border-steel-border bg-surface">
          <div className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
            <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-6">
                <p className="text-[13px] font-medium tracking-wide text-gold">
                  Condição de lançamento
                </p>
                <h2 className="mt-3 font-display text-[clamp(1.7rem,2.8vw,2.35rem)] font-bold leading-[1.15] tracking-[-0.02em] text-white">
                  Bônus de lançamento
                </h2>
                <div className="mt-5 max-w-[56ch] space-y-4 text-[15.5px] leading-[1.72] text-steel-light sm:text-[16px]">
                  <p>
                    Além do relatório da sua obra, você recebe o documento personalizado com a logo da sua empresa.
                  </p>
                  <p>
                    Depois da entrega, você também poderá enviar uma dúvida relacionada à análise recebida diretamente ao Lucas Leopoldo pelo WhatsApp.
                  </p>
                </div>
              </div>

              <div className="lg:col-span-6">
                <ul className="divide-y divide-steel-border border-t border-b border-steel-border">
                  {LAUNCH_BONUS_ITEMS.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-4 py-4 text-[15.5px] font-medium leading-relaxed text-[#F4F5F7]"
                    >
                      <Check
                        className="mt-1 h-[18px] w-[18px] shrink-0 text-gold"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-[13px] leading-relaxed text-steel-muted">
                  Importante: a dúvida deve estar relacionada à obra analisada e ao relatório entregue. Este bônus não inclui atendimento ilimitado.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 5. O que você recebe */}
        <section className="border-b border-steel-border bg-obsidian">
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
              </div>

              <div className="lg:col-span-6">
                <ReportOverviewSchematic />
              </div>
            </div>
          </div>
        </section>

        {/* 6. Diferencial */}
        <section className="border-b border-steel-border bg-surface">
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

        {/* 7. Sobre Lucas Leopoldo */}
        <section className="border-b border-steel-border bg-obsidian">
          <div className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="mx-auto w-full max-w-[400px] lg:col-span-5 lg:max-w-none">
                <MediaFrame
                  src={ASSETS.lucasPhotoUrl}
                  alt="Lucas Leopoldo, engenheiro mecânico da LL Engenharia"
                  aspectClass="aspect-[3/4]"
                  objectPositionClass="object-top"
                  fallbackKind="portrait"
                  fallbackLabel="Espaço reservado para a foto profissional de Lucas Leopoldo."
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

        {/* 8. Para quem é */}
        <section className="border-b border-steel-border bg-surface">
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

        {/* 9. O que acontece depois da compra? */}
        <section className="border-b border-steel-border bg-obsidian">
          <div className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-5">
                <p className="text-[13px] font-medium tracking-wide text-gold">
                  Passo a passo
                </p>
                <h2 className="mt-3 font-display text-[clamp(1.7rem,2.9vw,2.35rem)] font-bold leading-[1.16] tracking-[-0.02em] text-white">
                  O que acontece depois da compra?
                </h2>
                <p className="mt-4 max-w-[44ch] text-[15px] leading-[1.7] text-steel-muted">
                  Fluxo simples e objetivo desde a confirmação na Hotmart até o recebimento da análise e esclarecimento de dúvida.
                </p>
              </div>

              <div className="lg:col-span-7">
                <ol className="divide-y divide-steel-border border-t border-b border-steel-border">
                  {POST_PURCHASE_STEPS.map((step, index) => (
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
          </div>
        </section>

        {/* 10. Limite do serviço */}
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
                    O relatório é destinado ao orçamento preliminar e não substitui o projeto estrutural executivo, o detalhamento para fabricação ou a responsabilidade técnica da obra.
                  </p>
                  <p className="text-steel-muted">
                    Para analisar outra construção, será necessária uma nova aquisição.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 11. Oferta final */}
        <section id="oferta" className="border-b border-steel-border bg-obsidian">
          <div className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
            <div className="overflow-hidden rounded-sm border border-steel-border border-t-2 border-t-gold bg-surface">
              <div className="grid grid-cols-1 lg:grid-cols-12">
                <div className="p-7 sm:p-10 lg:col-span-7 lg:p-12">
                  <h2 className="font-display text-[clamp(1.75rem,3vw,2.45rem)] font-bold leading-[1.14] tracking-[-0.02em] text-white">
                    {OFFER.productName}
                  </h2>
                  <p className="mt-3 text-[16px] leading-[1.6] text-steel-light">
                    Análise personalizada de uma obra metálica.
                  </p>

                  <p className="mt-7 text-[13px] font-medium tracking-wide text-gold">
                    O cliente recebe:
                  </p>
                  <ul className="mt-4 space-y-3 border-t border-steel-border pt-6">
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
                  <p className="font-mono text-[clamp(2.5rem,4.5vw,3.35rem)] font-semibold leading-none tracking-tight text-white tabular-nums">
                    {OFFER.price}
                  </p>
                  <div className="mt-4 space-y-1 text-[14.5px] text-steel-light">
                    <p>Pagamento único.</p>
                    <p className="text-steel-muted">Uma obra por compra.</p>
                  </div>

                  <div className="mt-8">
                    <CheckoutButton
                      label="QUERO O MAPA DA MINHA OBRA"
                      size="lg"
                      fullWidth
                      onUnconfiguredClick={openHotmartNotice}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 12. Perguntas frequentes */}
        <section className="border-b border-steel-border bg-surface">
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
                  Informações objetivas sobre o escopo da análise preliminar.
                </p>
              </div>
              <div className="lg:col-span-8">
                <FaqAccordion />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 13. Rodapé */}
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
                Canais de contato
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
            <p>© {new Date().getFullYear()} LL Engenharia – Projetos Industriais. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>

      {/* Aviso discreto exibido apenas enquanto o link selecionado não for substituído */}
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
