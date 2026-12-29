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
      'Não. O material serve para apoiar o seu orçamento preliminar. Ele não substitui um projeto estrutural, um detalhamento técnico ou a responsabilidade técnica da obra.',
  },
  {
    id: 'quantas-obras',
    question: 'Quantas obras estão incluídas?',
    answer: 'Você recebe a análise de uma obra por compra.',
  },
  {
    id: 'quanto-tempo',
    question: 'Quanto tempo demora?',
    answer:
      'Eu te entrego o relatório em até 48 horas depois que todas as informações necessárias forem recebidas.',
  },
  {
    id: 'preciso-projeto-pronto',
    question: 'Preciso ter o projeto pronto?',
    answer:
      'Não. Você pode me enviar medidas, croquis, fotos ou os arquivos disponíveis. Quanto melhores forem os dados enviados, melhor será a análise.',
  },
  {
    id: 'modelo-3d',
    question: 'Como funciona o modelo 3D interativo da minha estrutura?',
    answer:
      'Eu preparo um modelo 3D em barras com base nas medidas e características que você me enviar e entrego um link exclusivo para você girar, aproximar e apresentar a proposta ao seu cliente. Trata-se de uma representação visual personalizada — não é um projeto estrutural e não deve ser usada para fabricação ou montagem.',
  },
  {
    id: 'como-envio',
    question: 'Como envio os dados?',
    answer:
      'Depois da compra, você acessará o produto na Hotmart e encontrará o link para preencher o formulário da sua obra.',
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
