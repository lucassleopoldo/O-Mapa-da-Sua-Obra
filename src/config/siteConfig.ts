import galpaoImg from '../assets/images/galpao_alma_cheia_1798485287896.jpg';

/**
 * Configuração central da página de vendas "O Mapa da Sua Obra".
 *
 * Substitua os valores abaixo pelos seus endereços reais.
 */
export const HOTMART_CHECKOUT_URL = "https://pay.hotmart.com/U109248913K";
export const WHATSAPP_URL = "https://wa.me/5566996090977";
export const INSTAGRAM_URL = "https://www.instagram.com/lucas.s.leopoldo/";
export const LINKEDIN_URL = "https://www.linkedin.com/in/lucas-leopoldo/";
export const EMAIL_CONTATO = "lucassleopoldo1@gmail.com";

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
    id: 'whatsapp',
    label: 'WhatsApp',
    detail: '(66) 99609-0977',
    href: WHATSAPP_URL,
  },
  {
    id: 'instagram',
    label: 'Instagram',
    detail: '@lucas.s.leopoldo',
    href: INSTAGRAM_URL,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    detail: 'in/lucas-leopoldo',
    href: LINKEDIN_URL,
  },
  {
    id: 'email',
    label: 'E-mail',
    detail: EMAIL_CONTATO,
    href: `mailto:${EMAIL_CONTATO}`,
  },
] as const;

export const OFFER = {
  productName: 'O Mapa da Sua Obra',
  companyName: 'LL Engenharia',
  divisionName: 'Projetos Industriais',
  price: 'R$ 89,00',
};
