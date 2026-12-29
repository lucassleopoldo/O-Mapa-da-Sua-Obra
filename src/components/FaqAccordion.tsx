import {ChevronDown} from 'lucide-react';
import {useState} from 'react';

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'substitui-projeto',
    question: 'O relatório substitui um projeto estrutural?',
    answer:
      'Não. O relatório serve para orçamento preliminar. Ele não substitui o projeto estrutural, o detalhamento técnico ou a responsabilidade técnica da obra.',
  },
  {
    id: 'quantas-obras',
    question: 'Quantas obras estão incluídas?',
    answer: 'Uma obra por compra.',
  },
  {
    id: 'prazo-entrega',
    question: 'Quanto tempo demora?',
    answer:
      'Até 48 horas depois que todas as informações necessárias forem recebidas.',
  },
  {
    id: 'tipo-de-obra',
    question: 'Que tipo de obra pode ser analisada?',
    answer:
      'Galpões e estruturas metálicas convencionais, desde que os dados enviados sejam suficientes para a análise. Estruturas especiais podem exigir uma avaliação separada.',
  },
  {
    id: 'apos-a-compra',
    question: 'O que acontece depois da compra?',
    answer:
      'Você receberá acesso ao produto na Hotmart e encontrará o link para preencher o formulário da obra. Depois do envio completo das informações, a análise será preparada e entregue em PDF.',
  },
  {
    id: 'preciso-projeto-pronto',
    question: 'Preciso ter o projeto pronto?',
    answer:
      'Não necessariamente. Você pode enviar as medidas, um croqui, imagens ou os arquivos disponíveis. Quanto melhores forem os dados enviados, melhor será a análise.',
  },
];

export function FaqAccordion() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <div className="border-t border-steel-border">
      {FAQ_ITEMS.map((item, index) => {
        const isOpen = openId === item.id;
        const panelId = `faq-panel-${item.id}`;
        const triggerId = `faq-trigger-${item.id}`;

        return (
          <div key={item.id} className="border-b border-steel-border">
            <h3 className="m-0">
              <button
                id={triggerId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleItem(item.id)}
                className="flex min-h-[64px] w-full items-center justify-between gap-6 py-5 text-left transition-colors duration-150 hover:text-gold cursor-pointer"
              >
                <span className="flex items-baseline gap-4">
                  <span className="font-mono text-[12px] font-medium text-gold tabular-nums shrink-0">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="font-display text-[17px] font-semibold leading-snug text-white sm:text-[18px]">
                    {item.question}
                  </span>
                </span>
                <ChevronDown
                  aria-hidden="true"
                  className={`h-5 w-5 shrink-0 text-steel-muted transition-transform duration-150 ${
                    isOpen ? 'rotate-180 text-gold' : ''
                  }`}
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              hidden={!isOpen}
              className="pb-6 pl-9 pr-4 sm:pl-10 sm:pr-12"
            >
              <p className="max-w-[65ch] text-[15.5px] leading-[1.7] text-steel-light">
                {item.answer}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
