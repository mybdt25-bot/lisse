export type ShadeName = 'Ribbon' | 'Toast' | 'Raspberry Jelly' | 'Salty Tan';
export type ScentLine = 'scented' | 'unscented';
export type WaitlistInterest = 'tint' | 'set' | 'limited_drop';
export type ProductType = 'single_tint' | 'tint_set' | 'lip_treatment';
export type ProductCategory = 'all' | 'singles' | 'sets' | 'limited';
export type LayerId = 'background' | 'glow' | 'tube' | 'copy';

export const VND_PER_USD = 26000;

export function formatVnd(usd: number): string {
  const vnd = Math.round(usd * VND_PER_USD);
  return `${vnd.toLocaleString('vi-VN')}₫`;
}

export const RHODE_MEDIA = {
  tintSetHero:
    '/assets/aistudio/tint-set-hero1-desktop_08c452cc-1308-4905-878e-898649b39282_2480x.jpg_2b63add6.webp',
  saltyTanTube:
    '/assets/aistudio/salty-tan-hero4-desktop_61d0a37a-869d-410c-8240-77f0c34cd8fa_2480x.jpg_8b420d36.webp',
  toastTube:
    '/assets/aistudio/Frame_16_586741f7-3d67-483d-beaa-f96e55ee7850_2480x.jpg_2ad37ea0.webp',
  raspberryTube:
    '/assets/aistudio/Frame_17_2480x.jpg_59bf8d35.webp',
  ribbonTube:
    '/assets/aistudio/pretzel-hero4-desktop_056c09fd-ee1f-46a7-8823-6bfcea1b6b7b_2480x.jpg_f4ea0604.webp',
  raspberrySwatch:
    '/assets/aistudio/RJ-SW-4_2480x.jpg_29502f2d.webp',
  raspberryMacro:
    '/assets/aistudio/rj-ingredients_d37e893a-ac64-43cb-8d4f-4b127e93f063_2480x.jpg_25dc9f22.webp',
  raspberryFeature:
    '/assets/aistudio/feature-raspberry_2480x.jpg_7c871407.webp',
  packagingRecycling:
    '/assets/aistudio/pretzel-recycling-d_2480x_399c4083.png',
  saltyTanLook:
    '/assets/aistudio/saltytan_640x.jpg_8558b88a.webp',
  tintSetIngredients:
    '/assets/aistudio/tint-set-ingred_2480x.jpg_09889270.webp',
  toastLook:
    '/assets/aistudio/toast_1067ae46-555c-4eae-aa3f-630524e09b10_640x.jpg_c342c694.webp',
  ribbonLook:
    '/assets/aistudio/PDP-Ribbon-1_2480x.jpg_19af489c.webp',
  raspberryLook:
    '/assets/aistudio/PDP-RJ-1_2480x.jpg_6153f7c8.webp',
  toastModelLook:
    '/assets/aistudio/PDP-Toast-1_2480x.jpg_2d4cd2ee.webp',
} as const;

export interface ShadeOption {
  name: ShadeName;
  color: string;
  twoLayerColor: string;
  description: string;
  descriptionVi: string;
  undertoneEn: string;
  undertoneVi: string;
  skinToneEn: string;
  skinToneVi: string;
  finish: string;
  bgSoft: string;
  notes: string;
  image: string;
  imagePosition: string;
  modelImage: string;
  modelImagePosition: string;
  closeUpImage?: string;
  price: number;
  availableScents: readonly ScentLine[];
  scentNoteEn: string;
  scentNoteVi: string;
  scentEn: string;
  scentVi: string;
  edition: 'Permanent' | 'Featured';
}

export interface CatalogItem {
  id: string;
  title: string;
  category: Exclude<ProductCategory, 'all'>;
  subtitle: string;
  description: string;
  price: number;
  compareAtPrice?: number;
  bundleSize?: 1 | 2 | 3 | 4;
  shade: ShadeName;
  interest: WaitlistInterest;
  image: string;
  imagePosition: string;
  meta: string;
  availableScents?: readonly ScentLine[];
}

export const ADMIN_EMAIL = 'mybdt25@uef.edu.vn';

export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const HEX_COLOR_REGEX = /^#[0-9A-Fa-f]{6}$/;

export const VALID_SHADES: readonly ShadeName[] = [
  'Ribbon',
  'Toast',
  'Raspberry Jelly',
  'Salty Tan',
];

export const VALID_INTERESTS: readonly WaitlistInterest[] = [
  'tint',
  'set',
  'limited_drop',
];

export const VALID_PRODUCT_TYPES: readonly ProductType[] = [
  'single_tint',
  'tint_set',
  'lip_treatment',
];

export const VALID_LAYERS: readonly LayerId[] = [
  'background',
  'glow',
  'tube',
  'copy',
];

export const LIMITS = {
  emailMin: 5,
  emailMax: 180,
  displayNameMax: 100,
  authorNameMin: 1,
  authorNameMax: 60,
  reviewTitleMin: 2,
  reviewTitleMax: 80,
  reviewCommentMin: 5,
  reviewCommentMax: 600,
  titleMin: 1,
  titleMax: 80,
  headlineMin: 1,
  headlineMax: 60,
  sublineMax: 100,
  tagTextMax: 40,
} as const;

export const SCENT_LABELS: Record<ScentLine, { en: string; vi: string }> = {
  scented: { en: 'Scented', vi: 'Có mùi (Scented)' },
  unscented: { en: 'Unscented', vi: 'Không mùi (Unscented)' },
};

export const SHADES: ShadeOption[] = [
  {
    name: 'Ribbon',
    color: '#D8A2B8',
    twoLayerColor: '#C982A0',
    description: 'Sheer pink.',
    descriptionVi: 'Hồng baby trong trẻo.',
    undertoneEn: 'Cool sheer pink',
    undertoneVi: 'Ánh hồng lạnh nhẹ nhàng',
    skinToneEn: 'Ideal for fair to light-medium skin tones for a fresh bare-lip glow.',
    skinToneVi: 'Phù hợp da sáng đến trung bình sáng, cho hiệu ứng hồng môi tự nhiên.',
    finish: 'Glossy, high-shine finish',
    bgSoft: '#F5EFEA',
    notes: 'Soft sheer pink that builds cleanly from one whisper layer to two glossy coats.',
    image: RHODE_MEDIA.ribbonTube,
    imagePosition: 'center center',
    modelImage: RHODE_MEDIA.ribbonLook,
    modelImagePosition: 'center 25%',
    price: 20,
    availableScents: ['scented', 'unscented'],
    scentNoteEn: 'Vanilla soft serve',
    scentNoteVi: 'Kem vani ngọt dịu',
    scentEn: 'Scented: vanilla soft serve · Unscented available',
    scentVi: 'Có mùi: kem vani dịu nhẹ · Có bản không mùi',
    edition: 'Permanent',
  },
  {
    name: 'Toast',
    color: '#B98E88',
    twoLayerColor: '#9E6E67',
    description: 'Rose taupe.',
    descriptionVi: 'Hồng đất ấm áp.',
    undertoneEn: 'Warm rose taupe',
    undertoneVi: 'Tông hồng đất trung tính ấm',
    skinToneEn: 'Flatters light, medium, and warm tan undertones effortlessly.',
    skinToneVi: 'Tôn da sáng, trung bình và da ngăm ấm, rất dễ dùng hàng ngày.',
    finish: 'Cushiony rose-taupe glaze',
    bgSoft: '#F2ECE6',
    notes: 'Rose taupe crafted for effortless everyday wear with buildable warmth.',
    image: RHODE_MEDIA.toastTube,
    imagePosition: '23% 50%',
    modelImage: RHODE_MEDIA.toastModelLook,
    modelImagePosition: 'center 30%',
    closeUpImage: RHODE_MEDIA.toastLook,
    price: 20,
    availableScents: ['scented', 'unscented'],
    scentNoteEn: 'Toasty crème brûlée',
    scentNoteVi: 'Crème brûlée nướng thơm dịu',
    scentEn: 'Scented: toasty crème brûlée · Unscented available',
    scentVi: 'Có mùi: crème brûlée thơm dịu · Có bản không mùi',
    edition: 'Permanent',
  },
  {
    name: 'Raspberry Jelly',
    color: '#9F315A',
    twoLayerColor: '#7E1E43',
    description: 'Crushed berry.',
    descriptionVi: 'Đỏ berry tươi mọng.',
    undertoneEn: 'Neutral-cool crushed berry',
    undertoneVi: 'Sắc berry tươi trong trẻo',
    skinToneEn: 'Brightens every complexion from fair to deep; sheer at one coat, juicy at two.',
    skinToneVi: 'Giúp sáng bừng mọi tông da; 1 lớp trong nhẹ, 2 lớp mọng nước rõ nét.',
    finish: 'Buildable berry tint',
    bgSoft: '#F4EAE8',
    notes: 'Crushed berry wash that delivers high-shine hydration with zero stickiness.',
    image: RHODE_MEDIA.raspberryTube,
    imagePosition: '23% 50%',
    modelImage: RHODE_MEDIA.raspberryLook,
    modelImagePosition: 'center 35%',
    closeUpImage: RHODE_MEDIA.raspberrySwatch,
    price: 20,
    availableScents: ['scented', 'unscented'],
    scentNoteEn: 'Ripe, juicy raspberry',
    scentNoteVi: 'Mâm xôi chín mọng',
    scentEn: 'Scented: ripe juicy raspberry · Unscented available',
    scentVi: 'Có mùi: mâm xôi chín mọng · Có bản không mùi',
    edition: 'Featured',
  },
  {
    name: 'Salty Tan',
    color: '#B86A73',
    twoLayerColor: '#964B55',
    description: 'Soft mauve.',
    descriptionVi: 'Hồng mauve dịu nhẹ.',
    undertoneEn: 'Soft mauve rose',
    undertoneVi: 'Hồng mauve pha nâu nhẹ',
    skinToneEn: 'Easy neutral-warm soft mauve loved for natural everyday polish.',
    skinToneVi: 'Sắc hồng mauve trầm dịu mắt, tự nhiên cho phong cách trang điểm tối giản.',
    finish: 'Glossy, high-shine finish',
    bgSoft: '#F3ECEA',
    notes: 'Soft mauve tint that leaves lips hydrated, smooth, and visibly replenished.',
    image: RHODE_MEDIA.saltyTanTube,
    imagePosition: '23% 50%',
    modelImage: RHODE_MEDIA.saltyTanLook,
    modelImagePosition: 'center 35%',
    price: 20,
    availableScents: ['scented'],
    scentNoteEn: 'Pineapple-coconut slushie',
    scentNoteVi: 'Đá xay dứa dừa nhiệt đới',
    scentEn: 'Scented only: pineapple-coconut slushie',
    scentVi: 'Chỉ có bản có mùi: dứa dừa nhiệt đới',
    edition: 'Permanent',
  },
];

export function supportsScent(shadeName: ShadeName, scent: ScentLine): boolean {
  const shade = SHADES.find((s) => s.name === shadeName);
  return shade ? shade.availableScents.includes(scent) : scent === 'scented';
}

export function getShadeScentSummary(
  shadeName: ShadeName,
  scent: ScentLine,
  lang: 'en' | 'vi'
): string {
  const shade = SHADES.find((s) => s.name === shadeName);
  if (!shade) return '';
  if (scent === 'unscented') {
    return lang === 'vi' ? 'Không mùi (Fragrance-free)' : 'Fragrance-free';
  }
  return lang === 'vi' ? shade.scentNoteVi : shade.scentNoteEn;
}

export const CATALOG_ITEMS: CatalogItem[] = [
  {
    id: 'single-ribbon',
    title: 'Peptide Lip Tint — Ribbon',
    category: 'singles',
    subtitle: 'Sheer pink · 10 ml',
    description:
      'A nourishing 10 ml tinted lip balm combining peptides, shea butter, vitamin E, babassu oil, and cupuaçu seed butter for sheer baby-pink shine. Available in Scented (vanilla soft serve) and Unscented.',
    price: 20,
    bundleSize: 1,
    shade: 'Ribbon',
    interest: 'tint',
    image: RHODE_MEDIA.ribbonTube,
    imagePosition: 'center center',
    meta: '10 ml · Scented / Unscented',
    availableScents: ['scented', 'unscented'],
  },
  {
    id: 'single-toast',
    title: 'Peptide Lip Tint — Toast',
    category: 'singles',
    subtitle: 'Rose taupe · 10 ml',
    description:
      'Buildable everyday rose-taupe tint that hydrates and leaves a smooth, glossy finish without feeling sticky. Available in Scented (toasty crème brûlée) and Unscented.',
    price: 20,
    bundleSize: 1,
    shade: 'Toast',
    interest: 'tint',
    image: RHODE_MEDIA.toastTube,
    imagePosition: '23% 50%',
    meta: '10 ml · Scented / Unscented',
    availableScents: ['scented', 'unscented'],
  },
  {
    id: 'single-raspberry',
    title: 'Peptide Lip Tint — Raspberry Jelly',
    category: 'singles',
    subtitle: 'Crushed berry · 10 ml',
    description:
      'Sheer crushed berry colour that layers smoothly from a subtle daily tint to a richer glossy glaze. Available in Scented (ripe juicy raspberry) and Unscented.',
    price: 20,
    bundleSize: 1,
    shade: 'Raspberry Jelly',
    interest: 'tint',
    image: RHODE_MEDIA.raspberryTube,
    imagePosition: '23% 50%',
    meta: '10 ml · Scented / Unscented',
    availableScents: ['scented', 'unscented'],
  },
  {
    id: 'single-salty-tan',
    title: 'Peptide Lip Tint — Salty Tan',
    category: 'singles',
    subtitle: 'Soft mauve · 10 ml',
    description:
      'Soft mauve everyday tint crafted for effortless hydration, gentle colour payoff, and high-shine comfort. Offered exclusively in Scented (pineapple-coconut slushie).',
    price: 20,
    bundleSize: 1,
    shade: 'Salty Tan',
    interest: 'tint',
    image: RHODE_MEDIA.saltyTanTube,
    imagePosition: '23% 50%',
    meta: '10 ml · Scented only',
    availableScents: ['scented'],
  },
  {
    id: 'tint-duo',
    title: 'Peptide Lip Tint Duo',
    category: 'sets',
    subtitle: 'Pick 2 shades · Save $2',
    description:
      'A thoughtful two-tube pairing of authentic 10 ml Rhode Peptide Lip Tints with your choice of Scented or Unscented (Salty Tan is Scented only).',
    price: 38,
    compareAtPrice: 40,
    bundleSize: 2,
    shade: 'Toast',
    interest: 'set',
    image: RHODE_MEDIA.raspberrySwatch,
    imagePosition: 'center center',
    meta: '2 × 10 ml · free first-order shipping',
  },
  {
    id: 'tint-trio',
    title: 'Peptide Lip Tint Trio',
    category: 'sets',
    subtitle: 'Pick 3 shades · Save $4',
    description:
      'Three buildable 10 ml shades bundled for modest savings. Mix Scented and Unscented options across our core four shades.',
    price: 56,
    compareAtPrice: 60,
    bundleSize: 3,
    shade: 'Salty Tan',
    interest: 'set',
    image: RHODE_MEDIA.raspberryFeature,
    imagePosition: 'center center',
    meta: '3 × 10 ml · modest bundle saving',
  },
  {
    id: 'tint-set-4',
    title: 'The 4-Shade Lip Tint Set',
    category: 'sets',
    subtitle: 'All 4 core shades · Save $6',
    description:
      'Complete four-tube collection featuring Ribbon, Toast, Raspberry Jelly, and Salty Tan — customize Scented or Unscented per shade (Salty Tan is Scented only).',
    price: 74,
    compareAtPrice: 80,
    bundleSize: 4,
    shade: 'Ribbon',
    interest: 'set',
    image: RHODE_MEDIA.tintSetHero,
    imagePosition: 'center center',
    meta: '4 × 10 ml · customizable',
  },
  {
    id: 'berry-swatch-drop',
    title: 'Raspberry Jelly — High-Shine Glaze',
    category: 'limited',
    subtitle: 'Texture showcase · Buildable gel',
    description:
      'Close-up preview of our signature translucent crushed berry finish showing how one to two coats build luminous shine.',
    price: 20,
    bundleSize: 1,
    shade: 'Raspberry Jelly',
    interest: 'limited_drop',
    image: RHODE_MEDIA.raspberryMacro,
    imagePosition: 'center center',
    meta: '10 ml · Scented / Unscented',
    availableScents: ['scented', 'unscented'],
  },
];

export const PRODUCT_TYPE_LABELS: Record<ProductType, string> = {
  single_tint: 'Single Lip Tint',
  tint_set: 'Duo / Trio / Set',
  lip_treatment: 'Lip Care Pairing',
};

export function relativeLuminance(hex: string): number {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return 0;
  const channels = [0, 2, 4].map((offset) => {
    const v = parseInt(clean.slice(offset, offset + 2), 16) / 255;
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
}

export function contrastInkOnColor(hex: string): string {
  return relativeLuminance(hex) > 0.22 ? '#2E2622' : '#FFFFFF';
}
