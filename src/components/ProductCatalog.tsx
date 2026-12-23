import { useState } from 'react';
import { ShoppingBag } from 'lucide-react';
import {
  CATALOG_ITEMS,
  formatVnd,
  getShadeScentSummary,
  type ProductCategory,
  RHODE_MEDIA,
  type ScentLine,
  SHADES,
  type ShadeName,
  supportsScent,
} from '../data/rhodeData';
import { useCart } from './CartContext';
import { useLanguage } from './LanguageContext';

interface ProductCatalogProps {
  selectedShade: ShadeName;
  onSelectShade: (name: ShadeName) => void;
  onOpenProduct: (productId: string) => void;
}

const CATEGORY_TABS: { id: ProductCategory; en: string; vi: string }[] = [
  { id: 'all', en: 'All products', vi: 'Tất cả' },
  { id: 'singles', en: 'Single tints', vi: 'Son lẻ' },
  { id: 'sets', en: 'Duo, Trio & Set', vi: 'Duo, Trio & Bộ 4' },
  { id: 'limited', en: 'Texture preview', vi: 'Chất son' },
];

const ITEM_TEXT_VI: Record<string, { title: string; subtitle: string; meta: string }> = {
  'single-ribbon': {
    title: 'Peptide Lip Tint — Ribbon',
    subtitle: 'Hồng baby trong trẻo · 10 ml',
    meta: '10 ml · Có mùi & Không mùi',
  },
  'single-toast': {
    title: 'Peptide Lip Tint — Toast',
    subtitle: 'Hồng đất ấm áp · 10 ml',
    meta: '10 ml · Có mùi & Không mùi',
  },
  'single-raspberry': {
    title: 'Peptide Lip Tint — Raspberry Jelly',
    subtitle: 'Đỏ berry mọng nước · 10 ml',
    meta: '10 ml · Có mùi & Không mùi',
  },
  'single-salty-tan': {
    title: 'Peptide Lip Tint — Salty Tan',
    subtitle: 'Hồng mauve dịu nhẹ · 10 ml',
    meta: '10 ml · Chỉ bản có mùi',
  },
  'tint-duo': {
    title: 'Bộ đôi Peptide Lip Tint Duo',
    subtitle: 'Chọn 2 màu · Tiết kiệm $2',
    meta: '2 × 10 ml · miễn phí ship đơn đầu',
  },
  'tint-trio': {
    title: 'Bộ ba Peptide Lip Tint Trio',
    subtitle: 'Chọn 3 màu · Tiết kiệm $4',
    meta: '3 × 10 ml · ưu đãi combo nhẹ nhàng',
  },
  'tint-set-4': {
    title: 'Bộ 4 màu Peptide Lip Tint Set',
    subtitle: 'Đủ 4 màu chủ lực · Tiết kiệm $6',
    meta: '4 × 10 ml · tự chọn màu & dòng mùi',
  },
  'berry-swatch-drop': {
    title: 'Raspberry Jelly — Cận cảnh chất son',
    subtitle: 'Chất gel bóng cao không bết dính',
    meta: '10 ml · Có mùi & Không mùi',
  },
};

const BUNDLE_CONFIG = {
  2: {
    id: 'tint-duo',
    labelEn: 'Duo · 2 tubes',
    labelVi: 'Duo · 2 tuýp',
    titleEn: 'Peptide Lip Tint Duo',
    titleVi: 'Bộ đôi Peptide Lip Tint Duo',
    price: 38,
    compareAt: 40,
    image: RHODE_MEDIA.raspberrySwatch,
  },
  3: {
    id: 'tint-trio',
    labelEn: 'Trio · 3 tubes',
    labelVi: 'Trio · 3 tuýp',
    titleEn: 'Peptide Lip Tint Trio',
    titleVi: 'Bộ ba Peptide Lip Tint Trio',
    price: 56,
    compareAt: 60,
    image: RHODE_MEDIA.raspberryFeature,
  },
  4: {
    id: 'tint-set-4',
    labelEn: '4-Shade Set',
    labelVi: 'Bộ 4 màu',
    titleEn: 'The 4-Shade Lip Tint Set',
    titleVi: 'Bộ 4 màu Peptide Lip Tint Set',
    price: 74,
    compareAt: 80,
    image: RHODE_MEDIA.tintSetHero,
  },
} as const;

export function ProductCatalog({
  selectedShade,
  onSelectShade,
  onOpenProduct,
}: ProductCatalogProps) {
  const { lang, tr } = useLanguage();
  const { addItem } = useCart();
  const [scentLine, setScentLine] = useState<'all' | ScentLine>('all');
  const [category, setCategory] = useState<ProductCategory>('all');
  const [bundleSize, setBundleSize] = useState<2 | 3 | 4>(2);
  const [customSetShades, setCustomSetShades] = useState<ShadeName[]>([
    'Ribbon',
    'Toast',
    'Raspberry Jelly',
    'Salty Tan',
  ]);
  const [customSetScents, setCustomSetScents] = useState<ScentLine[]>([
    'scented',
    'scented',
    'unscented',
    'scented',
  ]);

  const filteredItems = CATALOG_ITEMS.filter((item) => {
    const matchesCat = category === 'all' || item.category === category;
    if (!matchesCat) return false;
    if (scentLine === 'unscented') {
      if (item.category === 'singles' || item.category === 'limited') {
        return supportsScent(item.shade, 'unscented');
      }
      return true;
    }
    return true;
  });

  const activeBundle = BUNDLE_CONFIG[bundleSize];
  const visibleSlots = customSetShades.slice(0, bundleSize);
  const visibleScents = customSetScents.slice(0, bundleSize);

  const updateSetSlot = (index: number, nextShade: ShadeName) => {
    setCustomSetShades((prev) => {
      const next = [...prev];
      next[index] = nextShade;
      return next;
    });
    if (nextShade === 'Salty Tan') {
      setCustomSetScents((prev) => {
        const next = [...prev];
        next[index] = 'scented';
        return next;
      });
    }
  };

  const updateSetScent = (index: number, nextScent: ScentLine) => {
    if (!supportsScent(customSetShades[index], nextScent)) return;
    setCustomSetScents((prev) => {
      const next = [...prev];
      next[index] = nextScent;
      return next;
    });
  };

  const defaultCartScentForItem = (itemShade: ShadeName): ScentLine => {
    if (scentLine === 'unscented' && supportsScent(itemShade, 'unscented')) {
      return 'unscented';
    }
    return 'scented';
  };

  return (
    <section
      id="catalog"
      className="py-20 lg:py-24"
      style={{ backgroundColor: 'var(--surface)' }}
    >
      <div className="max-w-[1120px] mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div>
            <h2 className="font-display font-extrabold text-[clamp(30px,4.5vw,48px)] leading-[1.06]">
              {tr('Two lines: Scented & Unscented.', 'Hai dòng: Có mùi & Không mùi.')}
            </h2>
            <p className="mt-3 max-w-[58ch] text-[16.5px]" style={{ color: 'var(--muted)' }}>
              {tr(
                'Focused on our four signature 10 ml shades ($20 / ~520.000₫). Ribbon, Toast, and Raspberry Jelly come in both Scented and Unscented; Salty Tan is Scented only.',
                'Tập trung vào 4 màu chủ lực 10 ml ($20 / ~520.000₫). Ribbon, Toast và Raspberry Jelly có đủ 2 dòng; riêng Salty Tan chỉ có bản Có mùi.'
              )}
            </p>
          </div>

          <div
            className="inline-flex flex-wrap items-center gap-1 p-1 rounded-2xl border self-start lg:self-auto"
            style={{ backgroundColor: 'var(--bg)', borderColor: 'var(--line)' }}
            role="tablist"
            aria-label={tr('Filter lip products', 'Lọc dòng son')}
          >
            {CATEGORY_TABS.map((tab) => {
              const active = category === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(tab.id)}
                  className="px-3.5 py-2 rounded-xl text-[13.5px] font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                  style={{
                    backgroundColor: active ? 'var(--surface)' : 'transparent',
                    color: active ? 'var(--ink)' : 'var(--muted)',
                  }}
                >
                  {lang === 'vi' ? tab.vi : tab.en}
                </button>
              );
            })}
          </div>
        </div>

        {/* Scented / Unscented Line Switcher */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 pb-5 border-b" style={{ borderColor: 'var(--line)' }}>
          <div
            className="inline-flex items-center gap-1 p-1 rounded-2xl border"
            style={{ backgroundColor: 'var(--bg)', borderColor: 'var(--line)' }}
            role="group"
            aria-label={tr('Choose Scented or Unscented line', 'Chọn dòng Scented hoặc Unscented')}
          >
            {[
              { id: 'all' as const, en: 'Both lines', vi: 'Tất cả dòng' },
              { id: 'scented' as const, en: 'Scented (4 shades)', vi: 'Scented · Có mùi (4 màu)' },
              { id: 'unscented' as const, en: 'Unscented (3 shades)', vi: 'Unscented · Không mùi (3 màu)' },
            ].map((opt) => {
              const active = scentLine === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setScentLine(opt.id)}
                  className="px-3.5 py-1.5 rounded-xl text-[13px] font-semibold whitespace-nowrap cursor-pointer transition-colors"
                  style={{
                    backgroundColor: active ? 'var(--accent)' : 'transparent',
                    color: active ? 'var(--accent-ink)' : 'var(--muted)',
                  }}
                >
                  {lang === 'vi' ? opt.vi : opt.en}
                </button>
              );
            })}
          </div>

          <p className="text-[13px]" style={{ color: 'var(--muted)' }}>
            {scentLine === 'unscented'
              ? tr(
                  'Note: Salty Tan is not available in Unscented.',
                  'Lưu ý: Màu Salty Tan không có phiên bản Không mùi (Unscented).'
                )
              : scentLine === 'scented'
              ? tr(
                  'Light signature scents: vanilla soft serve, crème brûlée, ripe raspberry & pineapple-coconut.',
                  'Hương nhẹ đặc trưng: kem vani, crème brûlée, mâm xôi chín và dứa dừa.'
                )
              : tr(
                  'Select any product card to pick Scented or Unscented before adding to bag.',
                  'Bấm vào sản phẩm để chọn chi tiết bản Có mùi hoặc Không mùi trước khi đặt.'
                )}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filteredItems.map((item) => {
            const shadeObj = SHADES.find((s) => s.name === item.shade);
            const isActiveShade = item.category === 'singles' && item.shade === selectedShade;
            const viCopy = ITEM_TEXT_VI[item.id];
            const titleText = lang === 'vi' && viCopy ? viCopy.title : item.title;
            const subText = lang === 'vi' && viCopy ? viCopy.subtitle : item.subtitle;
            const isScentedOnly = item.shade === 'Salty Tan' && item.category === 'singles';
            const cardScent = defaultCartScentForItem(item.shade);
            const scentMeta =
              item.category === 'sets'
                ? lang === 'vi' && viCopy
                  ? viCopy.meta
                  : item.meta
                : scentLine === 'scented' && shadeObj
                ? `${tr('Scented', 'Có mùi')} · ${getShadeScentSummary(shadeObj.name, 'scented', lang)}`
                : scentLine === 'unscented'
                ? tr('Unscented · Fragrance-free', 'Không mùi · Fragrance-free')
                : lang === 'vi' && viCopy
                ? viCopy.meta
                : item.meta;

            return (
              <article
                key={item.id}
                className="flex flex-col rounded-3xl border overflow-hidden transition-transform duration-200 hover:-translate-y-0.5"
                style={{
                  backgroundColor: 'var(--bg)',
                  borderColor: isActiveShade ? 'var(--ink)' : 'var(--line)',
                }}
              >
                <button
                  type="button"
                  onClick={() => {
                    onSelectShade(item.shade);
                    onOpenProduct(item.id);
                  }}
                  className="relative aspect-[4/4.2] overflow-hidden cursor-pointer block text-left"
                  style={{ backgroundColor: '#EAE4DD' }}
                  aria-label={titleText}
                >
                  <img
                    src={item.image}
                    alt={titleText}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                    style={{ objectPosition: item.imagePosition }}
                  />
                </button>

                <div className="p-4 flex flex-col flex-1 justify-between gap-4">
                  <div>
                    <div
                      className="text-[12px] font-medium flex items-center gap-1.5"
                      style={{ color: isScentedOnly ? 'var(--accent)' : 'var(--muted)' }}
                    >
                      {shadeObj && (
                        <span
                          className="w-2.5 h-2.5 rounded-full shrink-0"
                          style={{ backgroundColor: shadeObj.color }}
                        />
                      )}
                      <span className="truncate">{scentMeta}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        onSelectShade(item.shade);
                        onOpenProduct(item.id);
                      }}
                      className="mt-1.5 text-left font-display font-bold text-[17.5px] leading-snug cursor-pointer hover:underline"
                    >
                      {titleText}
                    </button>
                    <p className="mt-1 text-[13.5px] leading-relaxed" style={{ color: 'var(--muted)' }}>
                      {subText}
                    </p>
                  </div>

                  <div
                    className="flex items-end justify-between gap-2 pt-2.5 border-t"
                    style={{ borderColor: 'var(--line)' }}
                  >
                    <div className="tabular-nums leading-tight">
                      <div className="flex items-baseline gap-1.5">
                        <span className="font-display font-extrabold text-[18px]">
                          ${item.price}
                        </span>
                        {item.compareAtPrice && (
                          <span
                            className="text-[12.5px] line-through"
                            style={{ color: 'var(--muted)' }}
                          >
                            ${item.compareAtPrice}
                          </span>
                        )}
                      </div>
                      <span className="block text-[11.5px]" style={{ color: 'var(--muted)' }}>
                        ~{formatVnd(item.price)}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        addItem({
                          productId: item.id,
                          title: item.title,
                          titleVi: viCopy?.title || item.title,
                          shade: item.shade,
                          scent: item.category === 'sets' ? undefined : cardScent,
                          price: item.price,
                          image: item.image,
                          imagePosition: item.imagePosition,
                        })
                      }
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-[13px] font-semibold cursor-pointer whitespace-nowrap transition-all hover:brightness-110"
                      style={{
                        backgroundColor: 'var(--accent)',
                        color: 'var(--accent-ink)',
                      }}
                    >
                      <ShoppingBag className="w-3.5 h-3.5 shrink-0" />
                      <span>{tr('Add to bag', 'Thêm giỏ')}</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Duo / Trio / 4-Shade Custom Bundle Builder */}
        <div
          className="mt-12 rounded-[36px] border overflow-hidden grid grid-cols-1 lg:grid-cols-[0.95fr_1.05fr]"
          style={{ backgroundColor: 'var(--bg)', borderColor: 'var(--line)' }}
        >
          <button
            type="button"
            onClick={() => onOpenProduct(activeBundle.id)}
            className="relative min-h-[280px] lg:min-h-[390px] cursor-pointer block overflow-hidden"
            style={{ backgroundColor: '#FFFFFF' }}
            aria-label={lang === 'vi' ? activeBundle.titleVi : activeBundle.titleEn}
          >
            <img
              src={activeBundle.image}
              alt={lang === 'vi' ? activeBundle.titleVi : activeBundle.titleEn}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center transition-transform duration-300 hover:scale-[1.02]"
            />
          </button>

          <div className="p-7 sm:p-10 flex flex-col justify-center">
            <div className="flex flex-wrap items-center gap-1.5 mb-4 p-1 rounded-2xl border self-start" style={{ borderColor: 'var(--line)', backgroundColor: 'var(--surface)' }}>
              {([2, 3, 4] as const).map((size) => {
                const cfg = BUNDLE_CONFIG[size];
                const active = bundleSize === size;
                return (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setBundleSize(size)}
                    className="px-3.5 py-1.5 rounded-xl text-[13px] font-semibold whitespace-nowrap cursor-pointer transition-colors"
                    style={{
                      backgroundColor: active ? 'var(--ink)' : 'transparent',
                      color: active ? 'var(--bg)' : 'var(--muted)',
                    }}
                  >
                    {lang === 'vi' ? cfg.labelVi : cfg.labelEn}
                  </button>
                );
              })}
            </div>

            <h3 className="font-display font-extrabold text-[clamp(26px,3.6vw,36px)] leading-tight">
              {lang === 'vi' ? activeBundle.titleVi : activeBundle.titleEn}
            </h3>
            <p className="mt-2 text-[15px] max-w-[46ch]" style={{ color: 'var(--muted)' }}>
              {tr(
                `Save $${activeBundle.compareAt - activeBundle.price} (~${formatVnd(
                  activeBundle.compareAt - activeBundle.price
                )}). Pick shade and Scented / Unscented per tube — Salty Tan is Scented only.`,
                `Tiết kiệm $${activeBundle.compareAt - activeBundle.price} (~${formatVnd(
                  activeBundle.compareAt - activeBundle.price
                )}). Chọn màu và bản Có mùi / Không mùi từng tuýp (Salty Tan chỉ có bản Có mùi).`
              )}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-6">
              {visibleSlots.map((slotShade, idx) => {
                const shadeInfo = SHADES.find((s) => s.name === slotShade) || SHADES[0];
                const slotScent: ScentLine = supportsScent(slotShade, visibleScents[idx])
                  ? visibleScents[idx]
                  : 'scented';
                const unscentedAllowed = supportsScent(slotShade, 'unscented');
                return (
                  <div
                    key={idx}
                    className="rounded-2xl border p-3 space-y-2"
                    style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--line)' }}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="text-[11.5px] font-semibold"
                        style={{ color: 'var(--muted)' }}
                      >
                        {tr(`Tube ${idx + 1}`, `Tuýp ${idx + 1}`)}
                      </span>
                      <span
                        className="w-5 h-2.5 rounded-full"
                        style={{ backgroundColor: shadeInfo.color }}
                      />
                    </div>
                    <select
                      value={slotShade}
                      onChange={(e) => updateSetSlot(idx, e.target.value as ShadeName)}
                      aria-label={tr(`Select shade for tube ${idx + 1}`, `Chọn màu cho tuýp ${idx + 1}`)}
                      className="w-full text-[13.5px] font-semibold bg-transparent cursor-pointer focus:outline-none"
                      style={{ color: 'var(--ink)' }}
                    >
                      {SHADES.map((opt) => (
                        <option key={opt.name} value={opt.name}>
                          {opt.name}
                        </option>
                      ))}
                    </select>
                    <div className="flex gap-1.5 pt-1">
                      {(['scented', 'unscented'] as const).map((sc) => {
                        const allowed = sc === 'scented' || unscentedAllowed;
                        const active = slotScent === sc;
                        return (
                          <button
                            key={sc}
                            type="button"
                            disabled={!allowed}
                            onClick={() => updateSetScent(idx, sc)}
                            className="flex-1 py-1 px-2 rounded-lg text-[11.5px] font-semibold border transition-colors disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                            style={{
                              borderColor: active ? 'var(--ink)' : 'var(--line)',
                              backgroundColor: active ? 'var(--bg)' : 'transparent',
                              color: active ? 'var(--ink)' : 'var(--muted)',
                            }}
                          >
                            {sc === 'scented'
                              ? tr('Scented', 'Có mùi')
                              : tr('Unscented', 'Không mùi')}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <div className="tabular-nums mr-1 leading-tight">
                <div className="flex items-baseline gap-2">
                  <span className="font-display font-extrabold text-[28px]">
                    ${activeBundle.price}
                  </span>
                  <span className="text-[15px] line-through" style={{ color: 'var(--muted)' }}>
                    ${activeBundle.compareAt}
                  </span>
                </div>
                <span className="block text-[12.5px]" style={{ color: 'var(--muted)' }}>
                  ~{formatVnd(activeBundle.price)}
                </span>
              </div>
              <button
                type="button"
                onClick={() =>
                  addItem({
                    productId: activeBundle.id,
                    title: activeBundle.titleEn,
                    titleVi: activeBundle.titleVi,
                    shade: visibleSlots[0],
                    customShades: [...visibleSlots],
                    customScents: visibleSlots.map((sh, i) =>
                      supportsScent(sh, visibleScents[i]) ? visibleScents[i] : 'scented'
                    ),
                    price: activeBundle.price,
                    image: activeBundle.image,
                    imagePosition: 'center center',
                  })
                }
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-[15px] font-bold cursor-pointer transition-all hover:brightness-110"
                style={{
                  backgroundColor: 'var(--accent)',
                  color: 'var(--accent-ink)',
                }}
              >
                <ShoppingBag className="w-4 h-4" />
                <span>{tr('Add bundle to bag', 'Thêm bộ vào giỏ')}</span>
              </button>
              <button
                type="button"
                onClick={() => onOpenProduct(activeBundle.id)}
                className="px-5 py-3 rounded-full text-[14.5px] font-semibold border cursor-pointer transition-opacity hover:opacity-75"
                style={{ borderColor: 'var(--ink)', color: 'var(--ink)' }}
              >
                {tr('View details', 'Xem chi tiết')}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
