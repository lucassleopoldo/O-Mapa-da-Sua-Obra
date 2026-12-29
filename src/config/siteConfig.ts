import galpaoImg from '../assets/images/galpao_alma_cheia_1798485287896.jpg';

/**
 * Configuração central da página de vendas "O Mapa da Sua Obra".
 *
 * Substitua os valores abaixo pelos seus links e e-mail reais.
 */
export const HOTMART_CHECKOUT_URL = "COLE_AQUI_O_LINK_REAL";
export const WHATSAPP_URL = "COLE_AQUI_O_LINK_REAL";
export const INSTAGRAM_URL = "COLE_AQUI_O_LINK_REAL";
export const LINKEDIN_URL = "COLE_AQUI_O_LINK_REAL";
export const EMAIL_CONTATO = "COLE_AQUI_O_EMAIL_REAL";

export function isLinkConfigured(value: string): boolean {
  const trimmed = value.trim();
  return (
    trimmed.length > 0 &&
    !trimmed.includes('COLE_AQUI_')
  );
}

/**
 * Arquivos de mídia.
 * - logoUrl: deixe string vazia ('') para usar a marca vetorial da LL Engenharia,
 *   ou importe/informe o caminho do arquivo enviado.
 * - galpaoImageUrl: foto do galpão de alma cheia.
 * - lucasPhotoUrl: retrato oficial de Lucas Leopoldo em preto e dourado.
 */
export const ASSETS = {
  logoUrl: '',
  galpaoImageUrl: galpaoImg,
  lucasPhotoUrl: './assets/aistudio/Retrato_profissional_em_preto_e_dourado_1973846e.png',
};

/**
 * Links de contato exibidos no rodapé.
 * Todos apontam diretamente para as constantes definidas acima.
 */
export const SOCIAL_LINKS = [
  {
    id: 'instagram',
    label: 'Instagram',
    varName: 'INSTAGRAM_URL',
    rawValue: INSTAGRAM_URL,
    href: INSTAGRAM_URL,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    varName: 'LINKEDIN_URL',
    rawValue: LINKEDIN_URL,
    href: LINKEDIN_URL,
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    varName: 'WHATSAPP_URL',
    rawValue: WHATSAPP_URL,
    href: WHATSAPP_URL,
  },
  {
    id: 'email',
    label: 'E-mail',
    varName: 'EMAIL_CONTATO',
    rawValue: EMAIL_CONTATO,
    href: isLinkConfigured(EMAIL_CONTATO) ? `mailto:${EMAIL_CONTATO}` : EMAIL_CONTATO,
  },
] as const;

export const OFFER = {
  productName: 'O Mapa da Sua Obra',
  companyName: 'LL Engenharia',
  divisionName: 'Projetos Industriais',
  price: 'R$ 89,00',
};
