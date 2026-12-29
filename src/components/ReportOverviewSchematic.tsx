/**
 * Esquema ilustrativo da estrutura do relatório entregue em PDF.
 * Apresenta exclusivamente os tópicos reais do produto, sem números fictícios.
 */
const REPORT_SECTIONS = [
  {code: '01', label: 'Identificação e medidas da obra'},
  {code: '02', label: 'Parâmetros de cobertura e vento da região'},
  {code: '03', label: 'Peso previsto da estrutura'},
  {code: '04', label: 'Consumo previsto em kg/m²'},
  {code: '05', label: 'Custo previsto do aço'},
  {code: '06', label: 'Fatores que podem alterar o peso e observações'},
];

export function ReportOverviewSchematic() {
  return (
    <div className="rounded-sm border border-steel-border bg-obsidian p-6 sm:p-8">
      <div className="flex items-start justify-between gap-4 border-b border-steel-border pb-5">
        <div>
          <p className="text-[12px] font-medium text-steel-muted">
            Modelo de entrega · Formato PDF
          </p>
          <h3 className="mt-1.5 font-display text-[19px] font-bold tracking-tight text-white">
            O Mapa da Sua Obra
          </h3>
          <p className="mt-1 text-[13px] text-steel-muted">
            LL Engenharia · Projetos Industriais
          </p>
        </div>
        <div
          aria-hidden="true"
          className="hidden h-12 w-12 shrink-0 items-center justify-center border border-steel-border bg-surface sm:flex"
        >
          {/* Minimal structural portal frame schematic */}
          <svg viewBox="0 0 40 40" className="h-7 w-7" fill="none">
            <path d="M5 32V15L20 8L35 15V32" stroke="#D4A017" strokeWidth="1.75" />
            <path d="M5 20H35" stroke="#3A424F" strokeWidth="1.25" />
            <path d="M20 8V32" stroke="#3A424F" strokeWidth="1.25" strokeDasharray="2 2" />
            <path d="M3 32H37" stroke="#98A2B0" strokeWidth="1.25" />
          </svg>
        </div>
      </div>

      {/* Desenho técnico estilizado de pórtico de alma cheia */}
      <div
        aria-hidden="true"
        className="my-6 flex items-center justify-center border border-steel-border/80 bg-surface px-4 py-6"
      >
        <svg viewBox="0 0 360 116" className="h-auto w-full max-w-[340px]" fill="none">
          {/* Grade sutil de referência */}
          <line x1="20" y1="98" x2="340" y2="98" stroke="#3A424F" strokeWidth="1.2" />
          <line x1="56" y1="106" x2="304" y2="106" stroke="#262C36" strokeWidth="1" />
          {/* Cotas externas */}
          <line x1="56" y1="101" x2="56" y2="111" stroke="#D4A017" strokeWidth="1" />
          <line x1="304" y1="101" x2="304" y2="111" stroke="#D4A017" strokeWidth="1" />
          {/* Colunas de alma cheia */}
          <path d="M52 98V38L62 34V98H52Z" fill="#262C36" stroke="#C6CDD6" strokeWidth="1.2" />
          <path d="M298 98V34L308 38V98H298Z" fill="#262C36" stroke="#C6CDD6" strokeWidth="1.2" />
          {/* Vigas de cobertura */}
          <path d="M52 38L180 12L308 38L304 45L180 20L56 45L52 38Z" fill="#262C36" stroke="#D4A017" strokeWidth="1.4" />
          {/* Eixo de simetria */}
          <line x1="180" y1="6" x2="180" y2="98" stroke="#3A424F" strokeWidth="1" strokeDasharray="4 4" />
          {/* Terças */}
          <circle cx="116" cy="25" r="2" fill="#D4A017" />
          <circle cx="244" cy="25" r="2" fill="#D4A017" />
          <circle cx="180" cy="12" r="2" fill="#D4A017" />
          {/* Contraventamento lateral tracejado */}
          <line x1="62" y1="46" x2="106" y2="98" stroke="#3A424F" strokeWidth="1" strokeDasharray="3 3" />
          <line x1="298" y1="46" x2="254" y2="98" stroke="#3A424F" strokeWidth="1" strokeDasharray="3 3" />
        </svg>
      </div>

      <p className="mb-3 text-[12px] font-medium text-steel-muted">
        Estrutura prevista do documento
      </p>
      <ul className="divide-y divide-steel-border border-t border-b border-steel-border">
        {REPORT_SECTIONS.map((item) => (
          <li key={item.code} className="flex items-baseline gap-3.5 py-2.5 text-[13.5px]">
            <span className="font-mono text-[11.5px] font-medium text-gold tabular-nums shrink-0">
              {item.code}
            </span>
            <span className="text-steel-light">{item.label}</span>
          </li>
        ))}
      </ul>

      <p className="mt-5 text-[12px] leading-relaxed text-steel-muted">
        Documento técnico para apoio ao orçamento preliminar. Não substitui projeto estrutural executivo.
      </p>
    </div>
  );
}
