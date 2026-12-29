import {Box} from 'lucide-react';
import {useState} from 'react';
import {ASSETS} from '../config/siteConfig';

/**
 * Área preparada para exibir o modelo 3D interativo da estrutura.
 * Basta informar ASSETS.model3dPreviewUrl em src/config/siteConfig.ts
 * para substituir o esquema isométrico abaixo pela imagem real do modelo.
 */
export function Model3DPreview() {
  const [imgError, setImgError] = useState(false);
  const hasRealPreview = ASSETS.model3dPreviewUrl.trim().length > 0 && !imgError;

  return (
    <div className="overflow-hidden rounded-sm border border-steel-border bg-obsidian">
      <div className="flex items-center justify-between gap-3 border-b border-steel-border px-4 py-3">
        <span className="inline-flex items-center gap-2 text-[12.5px] font-medium text-steel-light">
          <Box className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
          <span>Modelo 3D interativo da sua estrutura</span>
        </span>
        <span className="font-mono text-[11px] text-steel-muted">
          Página exclusiva
        </span>
      </div>

      {hasRealPreview ? (
        <div className="aspect-[16/10] w-full bg-surface">
          <img
            src={ASSETS.model3dPreviewUrl}
            alt="Representação visual personalizada do modelo 3D interativo em barras da estrutura"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover"
          />
        </div>
      ) : (
        <div
          aria-hidden="true"
          className="flex aspect-[16/10] w-full items-center justify-center bg-gradient-to-b from-surface to-obsidian p-6"
        >
          {/* Desenho isométrico limpo de pórtico espacial em barras */}
          <svg viewBox="0 0 420 220" className="h-auto w-full max-w-[380px]" fill="none">
            {/* Base/piso de referência */}
            <polygon
              points="40,156 196,204 380,148 224,104"
              stroke="#262C36"
              strokeWidth="1.2"
              fill="#12151A"
              fillOpacity="0.6"
            />
            {/* Pórtico traseiro (3) */}
            <line x1="224" y1="104" x2="224" y2="54" stroke="#4D5768" strokeWidth="1.8" />
            <line x1="380" y1="148" x2="380" y2="98" stroke="#4D5768" strokeWidth="1.8" />
            <polyline points="224,54 302,38 380,98" stroke="#4D5768" strokeWidth="1.8" />
            {/* Pórtico intermediário (2) */}
            <line x1="132" y1="130" x2="132" y2="76" stroke="#8E96A0" strokeWidth="2" />
            <line x1="288" y1="176" x2="288" y2="122" stroke="#8E96A0" strokeWidth="2" />
            <polyline points="132,76 210,58 288,122" stroke="#B4BCC7" strokeWidth="2" />
            {/* Pórtico frontal (1) */}
            <line x1="40" y1="156" x2="40" y2="98" stroke="#F4F5F7" strokeWidth="2.4" />
            <line x1="196" y1="204" x2="196" y2="146" stroke="#F4F5F7" strokeWidth="2.4" />
            <polyline points="40,98 118,78 196,146" stroke="#D4A017" strokeWidth="2.5" />
            {/* Terças longitudinais douradas */}
            <line x1="118" y1="78" x2="302" y2="38" stroke="#D4A017" strokeWidth="1.5" />
            <line x1="79" y1="88" x2="263" y2="46" stroke="#D4A017" strokeWidth="1.2" strokeOpacity="0.7" />
            <line x1="157" y1="112" x2="341" y2="68" stroke="#D4A017" strokeWidth="1.2" strokeOpacity="0.7" />
            {/* Vigas de bordo */}
            <line x1="40" y1="98" x2="224" y2="54" stroke="#98A2B0" strokeWidth="1.5" />
            <line x1="196" y1="146" x2="380" y2="98" stroke="#98A2B0" strokeWidth="1.5" />
            {/* Contraventamentos em X */}
            <line x1="40" y1="98" x2="132" y2="130" stroke="#5F6978" strokeWidth="1" strokeDasharray="4 3" />
            <line x1="40" y1="156" x2="132" y2="76" stroke="#5F6978" strokeWidth="1" strokeDasharray="4 3" />
            <line x1="196" y1="146" x2="288" y2="176" stroke="#5F6978" strokeWidth="1" strokeDasharray="4 3" />
            <line x1="196" y1="204" x2="288" y2="122" stroke="#5F6978" strokeWidth="1" strokeDasharray="4 3" />
            {/* Nós */}
            <circle cx="118" cy="78" r="2.6" fill="#D4A017" />
            <circle cx="210" cy="58" r="2.3" fill="#D4A017" />
            <circle cx="302" cy="38" r="2.2" fill="#D4A017" />
          </svg>
        </div>
      )}
    </div>
  );
}
