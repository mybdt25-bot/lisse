import { useState } from 'react';
import {
  formatVnd,
  getShadeScentSummary,
  RHODE_MEDIA,
  type ScentLine,
  SHADES,
  type ShadeName,
  type ShadeOption,
  supportsScent,
} from '../data/rhodeData';
import { useLanguage } from './LanguageContext';

interface HeroSectionProps {
  selectedShade: ShadeOption;
  onSelectShade: (name: ShadeName) => void;
}

type GalleryItem = {
  id: string;
  label: string;
  image: string;
  objectPosition: string;
  alt: string;
  shade?: ShadeName;
};

const CORE_PILLARS = [
  {
    titleEn: 'Lip care',
    titleVi: 'Dưỡng môi',
    detailEn: 'Hydration & nourishment with peptides',
    detailVi: 'Cấp ẩm và nuôi dưỡng cùng peptides',
  },
  {
    titleEn: 'Scented & Unscented',
    titleVi: 'Có mùi & Không mùi',
    detailEn: '4 core shades · Salty Tan is Scented only',
    detailVi: '4 màu chủ lực · Salty Tan chỉ bản có mùi',
  },
  {
    titleEn: 'Glossy finish',
    titleVi: 'Bóng mượt mỗi ngày',
    detailEn: 'High-shine gel without stickiness',
    detailVi: 'Chất gel bóng nhẹ, không bết dính',
  },
  {
    titleEn: '10 ml · Vegan',
    titleVi: '10 ml · Thuần chay',
    detailEn: 'Cruelty-free & transparent batch info',
    detailVi: 'Không thử nghiệm ĐV, rõ số lô nhập',
  },
];

export function HeroSection({ selectedShade, onSelectShade }: HeroSectionProps) {
  const { lang, tr } = useLanguage();
  const [heroMode, setHeroMode] = useState<'set' | 'shade' | 'model' | 'swatch'>('set');
  const [heroScent, setHeroScent] = useState<ScentLine>('scented');
  const [imgFailed, setImgFailed] = useState<Record<string, boolean>>({});

  const effectiveScent: ScentLine = supportsScent(selectedShade.name, heroScent)
    ? heroScent
    : 'scented';

  const galleryItems: GalleryItem[] = [
    {
      id: 'set',
      label: tr('4-Shade Set', 'Bộ 4 màu'),
      image: RHODE_MEDIA.tintSetHero,
      objectPosition: 'center center',
      alt: tr(
        'Rhode Peptide Lip Tint collection featuring four core shades',
        'Bộ 4 màu son Rhode Peptide Lip Tint'
      ),
    },
    ...SHADES.map((s) => ({
      id: s.name,
      label: s.name,
      image: s.modelImage,
      objectPosition: s.modelImagePosition,
      alt: `Rhode Peptide Lip Tint ${s.name} on lips`,
      shade: s.name,
    })),
    {
      id: 'swatch',
      label: tr('Texture', 'Chất son'),
      image: RHODE_MEDIA.raspberrySwatch,
      objectPosition: 'center center',
      alt: tr(
        'Close-up swatch texture of Rhode Peptide Lip Tint in Raspberry Jelly',
        'Ảnh cận cảnh chất son Raspberry Jelly'
      ),
    },
  ];

  const activeMedia =
    heroMode === 'set'
      ? {
          image: RHODE_MEDIA.tintSetHero,
          objectPosition: 'center center',
          alt: tr(
            'Rhode Peptide Lip Tint set featuring all four shades',
            'Bộ 4 màu son Rhode Peptide Lip Tint'
          ),
          caption: tr(
            'Rhode Peptide Lip Tint · 4 core shades',
            'Rhode Peptide Lip Tint · 4 màu chủ lực'
          ),
        }
      : heroMode === 'swatch'
      ? {
          image: RHODE_MEDIA.raspberrySwatch,
          objectPosition: 'center center',
          alt: tr(
            'Glossy berry swatch texture of Peptide Lip Tint in Raspberry Jelly',
            'Chất son gel bóng Raspberry Jelly'
          ),
          caption: tr(
            'Lightweight non-sticky gel · Glossy finish',
            'Chất gel mỏng nhẹ không bết · Bóng mượt'
          ),
        }
      : heroMode === 'model'
      ? {
          image: selectedShade.modelImage,
          objectPosition: selectedShade.modelImagePosition,
          alt: `${selectedShade.name} editorial look`,
          caption: `${selectedShade.name} · ${
            effectiveScent === 'unscented'
              ? tr('Unscented', 'Không mùi')
              : getShadeScentSummary(selectedShade.name, 'scented', lang)
          }`,
        }
      : {
          image: selectedShade.image,
          objectPosition: selectedShade.imagePosition,
          alt: `Rhode Peptide Lip Tint in ${selectedShade.name}`,
          caption: `${selectedShade.name} · ${
            lang === 'vi' ? selectedShade.descriptionVi : selectedShade.description
          }`,
        };

  return (
    <>
      <section className="pt-10 pb-16 lg:pt-14 lg:pb-20">
        <div className="max-w-[1120px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-10 lg:gap-12 items-center">
          <div>
            <p className="text-[13px] font-medium mb-3" style={{ color: 'var(--muted)' }}>
              {tr(
                'Independent Vietnam retailer · Authentic Rhode 10 ml',
                'Nhà bán lẻ độc lập tại Việt Nam · Rhode chính hãng 10 ml'
              )}
            </p>
            <h1 className="font-display font-extrabold text-[clamp(40px,6vw,78px)] leading-[1.02] tracking-[-0.03em]">
              Peptide Lip Tint
            </h1>
            <p
              className="text-[18px] leading-relaxed max-w-[46ch] mt-5 mb-5"
              style={{ color: 'var(--muted)' }}
            >
              {tr(
                'Everyday lip care in four signature shades — offered in Scented and Unscented lines. Salty Tan is available exclusively in Scented.',
                'Chăm sóc môi mỗi ngày với 4 màu chủ lực — chia thành 2 dòng Có mùi (Scented) và Không mùi (Unscented). Riêng Salty Tan chỉ có bản Có mùi.'
              )}
            </p>

            <div className="flex flex-wrap items-baseline gap-2.5 mb-5 tabular-nums">
              <span className="font-display font-extrabold text-[26px]">$20</span>
              <span className="text-[15px]" style={{ color: 'var(--muted)' }}>
                · ~{formatVnd(20)} {tr('US reference retail price', 'giá tham chiếu Mỹ')}
              </span>
            </div>

            <div className="mb-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-[15px]" style={{ color: 'var(--muted)' }}>
              <span className="font-semibold">{tr('Shade:', 'Màu son:')}</span>
              <span className="font-semibold" style={{ color: 'var(--ink)' }}>
                {selectedShade.name}
              </span>
              <span className="opacity-60" aria-hidden="true">·</span>
              <span>
                {lang === 'vi'
                  ? selectedShade.descriptionVi
                  : selectedShade.description}
              </span>
            </div>

            <div className="flex flex-wrap gap-3 mb-5" role="group" aria-label={tr('Choose a shade', 'Chọn màu son')}>
              {SHADES.map((shade) => {
                const isActive = shade.name === selectedShade.name;
                return (
                  <button
                    key={shade.name}
                    type="button"
                    aria-label={shade.name}
                    aria-pressed={isActive}
                    title={shade.name}
                    onClick={() => {
                      onSelectShade(shade.name);
                      if (shade.name === 'Salty Tan') setHeroScent('scented');
                      setHeroMode('model');
                    }}
                    className="w-[46px] h-[46px] rounded-full cursor-pointer transition-transform duration-200 hover:scale-105"
                    style={{
                      backgroundColor: shade.color,
                      border: '3px solid var(--bg)',
                      boxShadow: isActive
                        ? '0 0 0 2.5px var(--ink)'
                        : '0 0 0 1.5px var(--line)',
                      transform: isActive ? 'scale(1.06)' : undefined,
                    }}
                  />
                );
              })}
            </div>

            {/* Compact Scented / Unscented toggle */}
            <div className="mb-7 space-y-2">
              <div
                className="inline-flex items-center p-1 rounded-2xl border"
                style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--line)' }}
                role="group"
                aria-label={tr('Choose scent line', 'Chọn dòng mùi hương')}
              >
                {(['scented', 'unscented'] as const).map((line) => {
                  const allowed = supportsScent(selectedShade.name, line);
                  const active = effectiveScent === line;
                  return (
                    <button
                      key={line}
                      type="button"
                      disabled={!allowed}
                      onClick={() => setHeroScent(line)}
                      className="px-3.5 py-1.5 rounded-xl text-[13px] font-semibold transition-colors whitespace-nowrap disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                      style={{
                        backgroundColor: active ? 'var(--ink)' : 'transparent',
                        color: active ? 'var(--bg)' : 'var(--muted)',
                      }}
                    >
                      {line === 'scented'
                        ? tr('Scented', 'Có mùi (Scented)')
                        : tr('Unscented', 'Không mùi (Unscented)')}
                    </button>
                  );
                })}
              </div>
              <p className="text-[13px]" style={{ color: 'var(--muted)' }}>
                {selectedShade.name === 'Salty Tan'
                  ? tr(
                      'Scented only · Pineapple-coconut slushie (no Unscented version).',
                      'Chỉ có bản có mùi · Hương đá xay dứa dừa (không có bản không mùi).'
                    )
                  : getShadeScentSummary(selectedShade.name, effectiveScent, lang)}
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href="#catalog"
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-full text-[15.5px] font-bold whitespace-nowrap transition-all hover:brightness-110"
                style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-ink)' }}
              >
                {tr('Shop tints & sets', 'Mua son & bộ combo')}
              </a>
              <a
                href="#shades"
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-full text-[15.5px] font-bold border-[1.5px] whitespace-nowrap transition-opacity hover:opacity-75"
                style={{ borderColor: 'var(--ink)', color: 'var(--ink)' }}
              >
                {tr('Shade guide', 'Bảng màu & cách chọn')}
              </a>
            </div>
          </div>

          <div className="space-y-3">
            <div
              className="relative aspect-[4/3.6] sm:aspect-[4/3.8] rounded-[36px] overflow-hidden border"
              style={{
                backgroundColor: '#EAE4DD',
                borderColor: 'var(--line)',
              }}
            >
              {!imgFailed[activeMedia.image] ? (
                <img
                  src={activeMedia.image}
                  alt={activeMedia.alt}
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setImgFailed((prev) => ({ ...prev, [activeMedia.image]: true }))
                  }
                  className="w-full h-full object-cover transition-transform duration-500"
                  style={{ objectPosition: activeMedia.objectPosition }}
                />
              ) : (
                <div
                  className="w-full h-full flex items-center justify-center p-8 text-center"
                  style={{ backgroundColor: 'var(--soft)', color: 'var(--ink)' }}
                >
                  <span className="font-display font-bold text-2xl">
                    {activeMedia.caption}
                  </span>
                </div>
              )}

              <div
                className="absolute left-4 bottom-4 right-4 sm:right-auto px-4 py-1.5 text-[13px] font-medium rounded-full backdrop-blur-md"
                style={{
                  backgroundColor: 'color-mix(in srgb, var(--surface) 90%, transparent)',
                  color: 'var(--ink)',
                }}
              >
                {activeMedia.caption}
              </div>
            </div>

            <div className="grid grid-cols-6 gap-2" role="group" aria-label={tr('Product photos', 'Ảnh sản phẩm')}>
              {galleryItems.map((item) => {
                const isSelected =
                  (item.id === 'set' && heroMode === 'set') ||
                  (item.id === 'swatch' && heroMode === 'swatch') ||
                  (item.shade && (heroMode === 'model' || heroMode === 'shade') && item.shade === selectedShade.name);

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      if (item.id === 'set') setHeroMode('set');
                      else if (item.id === 'swatch') setHeroMode('swatch');
                      else if (item.shade) {
                        onSelectShade(item.shade);
                        if (item.shade === 'Salty Tan') setHeroScent('scented');
                        setHeroMode('model');
                      }
                    }}
                    title={item.label}
                    aria-label={item.label}
                    aria-pressed={Boolean(isSelected)}
                    className="relative aspect-square rounded-2xl overflow-hidden border cursor-pointer transition-all hover:opacity-100"
                    style={{
                      backgroundColor: '#EAE4DD',
                      borderColor: isSelected ? 'var(--ink)' : 'var(--line)',
                      boxShadow: isSelected ? '0 0 0 1.5px var(--ink)' : undefined,
                      opacity: isSelected ? 1 : 0.72,
                    }}
                  >
                    <img
                      src={item.image}
                      alt={item.label}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                      style={{ objectPosition: item.objectPosition }}
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <div
        className="border-y"
        style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--line)' }}
      >
        <div className="max-w-[1120px] mx-auto px-6 grid grid-cols-2 md:grid-cols-4">
          {CORE_PILLARS.map((fact, idx) => (
            <div
              key={fact.titleEn}
              className={`py-6 md:px-6 ${
                idx === 0 ? 'md:pl-0' : 'md:border-l'
              } ${idx % 2 === 1 ? 'pl-5 border-l md:border-l' : 'pr-4'} ${
                idx >= 2 ? 'border-t md:border-t-0' : ''
              }`}
              style={{ borderColor: 'var(--line)' }}
            >
              <b className="block font-display font-extrabold text-[19px] leading-tight">
                {lang === 'vi' ? fact.titleVi : fact.titleEn}
              </b>
              <span className="text-[14px]" style={{ color: 'var(--muted)' }}>
                {lang === 'vi' ? fact.detailVi : fact.detailEn}
              </span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
