import galpaoImg from '../assets/images/galpao_alma_cheia_1798485287896.jpg';

/**
 * Configuração central da página de vendas "O Mapa da Sua Obra".
 *
 * Substitua os valores abaixo pelos seus endereços reais.
 */
export const HOTMART_CHECKOUT_URL = "https://pay.hotmart.com/U109248913K";
export const WHATSAPP_URL = "COLE_AQUI_O_LINK_REAL_DO_WHATSAPP";
export const INSTAGRAM_URL = "COLE_AQUI_O_LINK_REAL_DO_INSTAGRAM";
export const LINKEDIN_URL = "COLE_AQUI_O_LINK_REAL_DO_LINKEDIN";
export const EMAIL_CONTATO = "COLE_AQUI_O_EMAIL_REAL";

export function isLinkConfigured(value: string): boolean {
  const trimmed = value.trim();
  return trimmed.length > 0 && !trimmed.includes('COLE_AQUI_');
}

/**
 * Arquivos de mídia da página.
 * - logoUrl: deixe '' para exibir a marca vetorial da LL Engenharia,
 *   ou informe o caminho relativo da logo enviada.
 * - galpaoImageUrl: foto real do galpão de alma cheia do portfólio.
 * - lucasPhotoUrl: foto oficial de Lucas Leopoldo enviada em preto e dourado.
 * - model3dPreviewUrl: quando quiser adicionar uma prévia/imagem real do modelo 3D interativo
 *   da estrutura, informe o caminho relativo aqui (deixe '' para usar o desenho isométrico em barras).
 */
export const ASSETS = {
  logoUrl: '',
  galpaoImageUrl: galpaoImg,
  lucasPhotoUrl: './assets/aistudio/Retrato_profissional_em_preto_e_dourado_1973846e.png',
  model3dPreviewUrl: '',
};

/**
 * Links de contato exibidos no rodapé.
 * Todos usam diretamente as constantes declaradas acima.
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
