import galpaoImg from '../assets/images/galpao_alma_cheia_1798485287896.jpg';
import lucasImg from '../assets/images/lucas_engenheiro_industrial_1798485285834.jpg';

/**
 * Configuração central da página de vendas "O Mapa da Sua Obra".
 *
 * Para atualizar o link de checkout, a logo, as fotos ou os contatos:
 * basta substituir os valores abaixo.
 */

// Substitua pelo seu link real de checkout da Hotmart.
export const HOTMART_CHECKOUT_URL = 'https://pay.hotmart.com/SEU_LINK_HOTMART_AQUI';

export function isHotmartConfigured(url: string = HOTMART_CHECKOUT_URL): boolean {
  return (
    url.trim().length > 0 &&
    !url.includes('SEU_LINK_HOTMART_AQUI') &&
    (url.startsWith('https://') || url.startsWith('http://'))
  );
}

/**
 * Arquivos de mídia.
 * - logoUrl: deixe string vazia ('') para usar a marca vetorial da LL Engenharia,
 *   ou importe/informe o caminho do arquivo enviado.
 * - galpaoImageUrl: substitua o import acima pela foto oficial do galpão de alma cheia do portfólio.
 * - lucasPhotoUrl: substitua o import acima pela foto profissional do Lucas em ambiente industrial.
 */
export const ASSETS = {
  logoUrl: '',
  galpaoImageUrl: galpaoImg,
  lucasPhotoUrl: lucasImg,
};

/**
 * Links de contato exibidos no rodapé.
 * Substitua pelos endereços oficiais da LL Engenharia.
 */
export const SOCIAL_LINKS = [
  {
    id: 'instagram',
    label: 'Instagram',
    href: 'https://instagram.com/llengenharia',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: 'https://linkedin.com/company/llengenharia',
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    href: 'https://wa.me/5500000000000',
  },
  {
    id: 'email',
    label: 'E-mail',
    href: 'mailto:contato@llengenharia.com.br',
  },
] as const;

export const OFFER = {
  productName: 'O Mapa da Sua Obra',
  companyName: 'LL Engenharia',
  divisionName: 'Projetos Industriais',
  price: 'R$ 89,00',
  scopeLine: 'Uma obra por compra',
  deliveryLine: 'Entrega em até 48 horas após o recebimento completo dos dados',
};
