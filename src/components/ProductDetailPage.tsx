import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, Check, Minus, Plus, ShoppingBag } from 'lucide-react';
import {
  CATALOG_ITEMS,
  type CatalogItem,
  formatVnd,
  getShadeScentSummary,
  RHODE_MEDIA,
  type ScentLine,
  SHADES,
  type ShadeName,
  supportsScent,
} from '../data/rhodeData';
import { useCart } from './CartContext';
import { useLanguage } from './LanguageContext';

interface ProductDetailPageProps {
  product: CatalogItem;
  onBack: () => void;
  onOpenProduct: (productId: string) => void;
  onSelectShade: (shade: ShadeName) => void;
}

const ITEM_DETAIL_VI: Record<
  string,
  { title: string; subtitle: string; description: string; meta: string }
> = {
  'single-ribbon': {
    title: 'Peptide Lip Tint — Ribbon',
    subtitle: 'Hồng baby trong trẻo · 10 ml',
    description:
      'Son dưỡng có màu kết hợp peptides, bơ hạt mỡ, vitamin E, dầu babassu và bơ hạt cupuaçu. Lên màu hồng baby nhẹ nhàng, bóng mượt không bết dính. Có đủ 2 dòng: Có mùi (kem vani dịu nhẹ) và Không mùi.',
    meta: '10 ml · Có mùi / Không mùi',
  },
  'single-toast': {
    title: 'Peptide Lip Tint — Toast',
    subtitle: 'Hồng đất ấm áp · 10 ml',
    description:
      'Sắc hồng đất trung tính dễ chồng từ 1 lớp nhẹ tự nhiên đến 2 lớp ấm áp, phù hợp đi học, đi làm hàng ngày. Có đủ 2 dòng: Có mùi (crème brûlée nướng) và Không mùi.',
    meta: '10 ml · Có mùi / Không mùi',
  },
  'single-raspberry': {
    title: 'Peptide Lip Tint — Raspberry Jelly',
    subtitle: 'Đỏ berry mọng nước · 10 ml',
    description:
      'Màu berry trong trẻo căng mọng với chất gel dưỡng êm môi, dễ điều chỉnh đậm nhạt theo sở thích. Có đủ 2 dòng: Có mùi (mâm xôi chín mọng) và Không mùi.',
    meta: '10 ml · Có mùi / Không mùi',
  },
  'single-salty-tan': {
    title: 'Peptide Lip Tint — Salty Tan',
    subtitle: 'Hồng mauve dịu nhẹ · 10 ml',
    description:
      'Sắc hồng mauve dịu mắt mang vẻ tự nhiên tinh tế, giữ đôi môi mềm mại và bóng khỏe suốt ngày dài. Phiên bản chỉ có dòng Có mùi (hương đá xay dứa dừa nhiệt đới).',
    meta: '10 ml · Chỉ bản Có mùi (Scented only)',
  },
  'tint-duo': {
    title: 'Bộ đôi Peptide Lip Tint Duo',
    subtitle: 'Chọn 2 màu · Tiết kiệm $2',
    description:
      'Hai tuýp Rhode Peptide Lip Tint 10 ml chính hãng tự chọn màu và dòng Có mùi / Không mùi (riêng Salty Tan chỉ có bản Có mùi).',
    meta: '2 × 10 ml · miễn phí vận chuyển đơn đầu',
  },
  'tint-trio': {
    title: 'Bộ ba Peptide Lip Tint Trio',
    subtitle: 'Chọn 3 màu · Tiết kiệm $4',
    description:
      'Bộ ba 3 tuýp 10 ml tiết kiệm nhẹ nhàng, phù hợp làm quà tặng hoặc phối giữa hai dòng Có mùi và Không mùi.',
    meta: '3 × 10 ml · ưu đãi combo hợp lý',
  },
  'tint-set-4': {
    title: 'Bộ 4 màu Peptide Lip Tint Set',
    subtitle: 'Đủ 4 màu chủ lực · Tiết kiệm $6',
    description:
      'Trọn bộ 4 tuýp Peptide Lip Tint gồm Ribbon, Toast, Raspberry Jelly và Salty Tan — tùy chọn dòng Có mùi hoặc Không mùi cho từng màu (Salty Tan chỉ có bản Có mùi).',
    meta: '4 × 10 ml · tự chọn màu & mùi hương',
  },
  'berry-swatch-drop': {
    title: 'Raspberry Jelly — Cận cảnh chất son',
    subtitle: 'Chất gel bóng cao không bết',
    description:
      'Hiển thị cận cảnh kết cấu gel mịn bóng của sắc berry trong trẻo giúp bạn hình dung rõ độ bóng khi không thể thử trực tiếp.',
    meta: '10 ml · Có mùi / Không mùi',
  },
};

export function ProductDetailPage({
  product,
  onBack,
  onOpenProduct,
  onSelectShade,
}: ProductDetailPageProps) {
  const { lang, tr } = useLanguage();
  const { addItem } = useCart();

  const bundleSize = product.bundleSize && product.bundleSize > 1 ? product.bundleSize : 1;
  const isCustomBundle = bundleSize > 1;

  const [selectedShade, setSelectedShade] = useState<ShadeName>(product.shade);
  const [selectedScent, setSelectedScent] = useState<ScentLine>('scented');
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
  const [quantity, setQuantity] = useState(1);
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);
  const [openAccordion, setOpenAccordion] = useState<string>('details');
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    setSelectedShade(product.shade);
    setSelectedScent('scented');
    setQuantity(1);
    setActivePhotoIndex(0);
    setJustAdded(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [product]);

  const viInfo = ITEM_DETAIL_VI[product.id];
  const displayTitle = lang === 'vi' && viInfo ? viInfo.title : product.title;
  const displaySubtitle = lang === 'vi' && viInfo ? viInfo.subtitle : product.subtitle;
  const displayDesc = lang === 'vi' && viInfo ? viInfo.description : product.description;
  const displayMeta = lang === 'vi' && viInfo ? viInfo.meta : product.meta;

  const activeShadeObj = useMemo(
    () => SHADES.find((s) => s.name === selectedShade) || SHADES[0],
    [selectedShade]
  );

  const effectiveScent: ScentLine = supportsScent(selectedShade, selectedScent)
    ? selectedScent
    : 'scented';
  const unscentedSupported = supportsScent(selectedShade, 'unscented');

  const visibleSlots = customSetShades.slice(0, bundleSize);
  const visibleScents = customSetScents.slice(0, bundleSize);

  const gallery = useMemo(() => {
    const base = [
      {
        src: product.image,
        position: product.imagePosition,
        label: displayTitle,
      },
      {
        src: activeShadeObj.modelImage,
        position: activeShadeObj.modelImagePosition,
        label: tr(
          `${activeShadeObj.name} on lips`,
          `Màu ${activeShadeObj.name} trên môi`
        ),
      },
      ...(activeShadeObj.closeUpImage
        ? [
            {
              src: activeShadeObj.closeUpImage,
              position: 'center center',
              label: tr(
                `${activeShadeObj.name} close-up`,
                `Cận cảnh màu ${activeShadeObj.name}`
              ),
            },
          ]
        : []),
      {
        src: activeShadeObj.image,
        position: activeShadeObj.imagePosition,
        label: activeShadeObj.name,
      },
      {
        src: RHODE_MEDIA.tintSetIngredients,
        position: 'center center',
        label: tr('Glossy sheer finish', 'Hiệu ứng bóng trong'),
      },
      {
        src: RHODE_MEDIA.raspberrySwatch,
        position: 'center center',
        label: tr('Gel texture swatch', 'Chất son thực tế'),
      },
    ];
    const seen = new Set<string>();
    return base
      .filter((item) => {
        if (seen.has(item.src)) return false;
        seen.add(item.src);
        return true;
      })
      .slice(0, 4);
  }, [product, activeShadeObj, displayTitle, tr]);

  const mainPhoto = gallery[activePhotoIndex] || gallery[0];

  const relatedProducts = useMemo(
    () => CATALOG_ITEMS.filter((it) => it.id !== product.id).slice(0, 4),
    [product.id]
  );

  const handleAddToBag = () => {
    addItem(
      {
        productId: product.id,
        title: product.title,
        titleVi: viInfo?.title || product.title,
        shade: isCustomBundle ? visibleSlots[0] : selectedShade,
        scent: isCustomBundle ? undefined : effectiveScent,
        customShades: isCustomBundle ? [...visibleSlots] : undefined,
        customScents: isCustomBundle
          ? visibleSlots.map((sh, i) =>
              supportsScent(sh, visibleScents[i]) ? visibleScents[i] : 'scented'
            )
          : undefined,
        price: product.price,
        image: product.image,
        imagePosition: product.imagePosition,
      },
      quantity
    );
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 2000);
  };

  const accordions = [
    {
      id: 'details',
      title: tr('Product details & authenticity', 'Chi tiết & Xác thực chính hãng'),
      content: tr(
        'Authentic 10 ml Rhode Peptide Lip Tint sourced through verified channels. Each unopened tube arrives with intact outer packaging and batch lot information. Cosmetic benefits focus on hydration, sheer buildable colour, and glossy shine — no medical or therapeutic claims.',
        'Sản phẩm Rhode Peptide Lip Tint 10 ml chính hãng từ nguồn hàng được kiểm chứng. Mỗi tuýp nguyên seal đi kèm bao bì gốc và thông tin số lô sản xuất. Công dụng mỹ phẩm tập trung cấp ẩm, tạo sắc màu trong trẻo dễ chồng lớp và độ bóng tự nhiên.'
      ),
    },
    {
      id: 'ingredients',
      title: tr('Key ingredients & scents', 'Thành phần & Dòng mùi hương'),
      content: tr(
        'Highlighted by Rhode: Peptides, Shea Butter, and Vitamin E, plus Babassu Oil and Cupuaçu Seed Butter. Vegan and cruelty-free. Scented versions: Ribbon (vanilla soft serve), Toast (toasty crème brûlée), Raspberry Jelly (ripe juicy raspberry), Salty Tan (pineapple-coconut slushie). Unscented (fragrance-free) is offered for Ribbon, Toast, and Raspberry Jelly only.',
        'Thành phần nổi bật: Peptides, Bơ hạt mỡ, Vitamin E, dầu Babassu và bơ hạt Cupuaçu. Thuần chay, không thử nghiệm động vật. Bản Có mùi: Ribbon (kem vani), Toast (crème brûlée), Raspberry Jelly (mâm xôi chín), Salty Tan (dứa dừa nhiệt đới). Bản Không mùi áp dụng cho Ribbon, Toast và Raspberry Jelly.'
      ),
    },
    {
      id: 'shipping',
      title: tr('Vietnam shipping, payment & returns', 'Giao hàng, thanh toán & đổi trả'),
      content: tr(
        'Domestic delivery across Vietnam with priority dispatch for Ho Chi Minh City and Hanoi (1–2 business days) and nationwide courier (3–5 days). First-order free shipping available at $38+. Payment options: Bank transfer, E-wallet, or Cash on Delivery (COD). Unopened items may be returned within 7–30 days per policy.',
        'Giao hàng nội địa Việt Nam ưu tiên TP.HCM và Hà Nội (1–2 ngày làm việc), toàn quốc (3–5 ngày). Miễn phí vận chuyển cho đơn từ $38 trở lên. Hỗ trợ Chuyển khoản ngân hàng, Ví điện tử và Thanh toán khi nhận hàng (COD). Đổi trả sản phẩm nguyên seal theo chính sách minh bạch.'
      ),
    },
  ];

  return (
    <div className="pt-8 pb-20 lg:pb-24">
      <div className="max-w-[1120px] mx-auto px-6">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 text-sm font-semibold cursor-pointer hover:opacity-75"
            style={{ color: 'var(--ink)' }}
          >
            <ArrowLeft className="w-4 h-4" />
            {tr('Back to all products', 'Quay lại danh mục')}
          </button>

          <nav className="text-xs flex items-center gap-2" style={{ color: 'var(--muted)' }}>
            <button type="button" onClick={onBack} className="hover:underline cursor-pointer">
              {tr('Shop', 'Sản phẩm')}
            </button>
            <span aria-hidden="true">/</span>
            <span className="truncate max-w-[220px]" style={{ color: 'var(--ink)' }}>
              {displayTitle}
            </span>
          </nav>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-10 lg:gap-14 items-start">
          {/* Left: Gallery */}
          <div className="space-y-3 lg:sticky lg:top-24">
            <div
              className="aspect-[4/4.2] rounded-[36px] overflow-hidden border"
              style={{ borderColor: 'var(--line)', backgroundColor: '#EAE4DD' }}
            >
              <img
                src={mainPhoto.src}
                alt={mainPhoto.label}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-all duration-300"
                style={{ objectPosition: mainPhoto.position }}
              />
            </div>

            <div className="grid grid-cols-4 gap-2.5">
              {gallery.map((photo, idx) => (
                <button
                  key={photo.src}
                  type="button"
                  onClick={() => setActivePhotoIndex(idx)}
                  aria-label={photo.label}
                  className="aspect-square rounded-2xl overflow-hidden border cursor-pointer transition-opacity"
                  style={{
                    backgroundColor: '#EAE4DD',
                    borderColor: activePhotoIndex === idx ? 'var(--ink)' : 'var(--line)',
                    boxShadow: activePhotoIndex === idx ? '0 0 0 1.5px var(--ink)' : undefined,
                    opacity: activePhotoIndex === idx ? 1 : 0.72,
                  }}
                >
                  <img
                    src={photo.src}
                    alt={photo.label}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                    style={{ objectPosition: photo.position }}
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Right: Contiguous Purchase Module */}
          <div className="space-y-6">
            <div>
              <p className="text-[13px] font-medium" style={{ color: 'var(--muted)' }}>
                {displayMeta}
              </p>
              <h1 className="mt-2 font-display font-extrabold text-[clamp(30px,4vw,44px)] leading-[1.06]">
                {displayTitle}
              </h1>
              <p className="mt-2 text-[17px]" style={{ color: 'var(--muted)' }}>
                {displaySubtitle}
              </p>

              <div className="mt-4 flex flex-wrap items-baseline gap-3 tabular-nums">
                <span className="font-display font-extrabold text-[30px]">
                  ${product.price}
                </span>
                {product.compareAtPrice && (
                  <span className="text-[18px] line-through" style={{ color: 'var(--muted)' }}>
                    ${product.compareAtPrice}
                  </span>
                )}
                <span className="text-[15px]" style={{ color: 'var(--muted)' }}>
                  · ~{formatVnd(product.price)}
                </span>
              </div>
              <p className="mt-1 text-[12.5px]" style={{ color: 'var(--muted)' }}>
                {tr(
                  'Reference USD price shown with VND estimate (26,000₫/USD). Shipping calculated transparently at checkout.',
                  'Giá tham chiếu USD kèm ước tính VNĐ (26.000₫/USD). Phí giao hàng hiển thị rõ trước khi đặt.'
                )}
              </p>
            </div>

            <p className="text-[15.5px] leading-relaxed" style={{ color: 'var(--ink)' }}>
              {displayDesc}
            </p>

            {isCustomBundle ? (
              <div
                className="rounded-2xl border p-4 space-y-3"
                style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--line)' }}
              >
                <p className="text-sm font-semibold">
                  {tr(
                    `Choose shade & scent line (${bundleSize} tubes)`,
                    `Chọn màu và dòng mùi (${bundleSize} tuýp)`
                  )}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {visibleSlots.map((slotShade, idx) => {
                    const info = SHADES.find((s) => s.name === slotShade) || SHADES[0];
                    const slotScent: ScentLine = supportsScent(slotShade, visibleScents[idx])
                      ? visibleScents[idx]
                      : 'scented';
                    const allowUnscented = supportsScent(slotShade, 'unscented');
                    return (
                      <div
                        key={idx}
                        className="rounded-xl border p-2.5 space-y-2"
                        style={{ backgroundColor: 'var(--bg)', borderColor: 'var(--line)' }}
                      >
                        <span className="block text-[11px] font-medium" style={{ color: 'var(--muted)' }}>
                          {tr(`Tube ${idx + 1}`, `Tuýp ${idx + 1}`)}
                        </span>
                        <div className="flex items-center gap-2">
                          <span
                            className="w-3.5 h-3.5 rounded-full shrink-0"
                            style={{ backgroundColor: info.color }}
                          />
                          <select
                            value={slotShade}
                            onChange={(e) => {
                              const val = e.target.value as ShadeName;
                              setCustomSetShades((prev) => {
                                const next = [...prev];
                                next[idx] = val;
                                return next;
                              });
                              if (val === 'Salty Tan') {
                                setCustomSetScents((prev) => {
                                  const next = [...prev];
                                  next[idx] = 'scented';
                                  return next;
                                });
                              }
                            }}
                            className="w-full text-[13px] font-semibold bg-transparent cursor-pointer focus:outline-none"
                          >
                            {SHADES.map((opt) => (
                              <option key={opt.name} value={opt.name}>
                                {opt.name}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div className="flex gap-1.5">
                          {(['scented', 'unscented'] as const).map((sc) => {
                            const allowed = sc === 'scented' || allowUnscented;
                            const active = slotScent === sc;
                            return (
                              <button
                                key={sc}
                                type="button"
                                disabled={!allowed}
                                onClick={() => {
                                  setCustomSetScents((prev) => {
                                    const next = [...prev];
                                    next[idx] = sc;
                                    return next;
                                  });
                                }}
                                className="flex-1 py-1 px-2 rounded-lg text-[11px] font-semibold border disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                                style={{
                                  borderColor: active ? 'var(--ink)' : 'var(--line)',
                                  backgroundColor: active ? 'var(--surface)' : 'transparent',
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
              </div>
            ) : (
              <div className="space-y-4">
                <div className="space-y-3">
                  <p className="text-sm font-semibold">
                    {tr('Shade:', 'Màu sắc:')}{' '}
                    <span className="font-normal" style={{ color: 'var(--muted)' }}>
                      {selectedShade} ·{' '}
                      {lang === 'vi' ? activeShadeObj.undertoneVi : activeShadeObj.undertoneEn}
                    </span>
                  </p>
                  <div className="flex flex-wrap gap-3">
                    {SHADES.map((shade) => {
                      const active = shade.name === selectedShade;
                      return (
                        <button
                          key={shade.name}
                          type="button"
                          onClick={() => {
                            setSelectedShade(shade.name);
                            onSelectShade(shade.name);
                            if (shade.name === 'Salty Tan') setSelectedScent('scented');
                            setActivePhotoIndex(1);
                          }}
                          aria-label={shade.name}
                          aria-pressed={active}
                          title={shade.name}
                          className="w-11 h-11 rounded-full cursor-pointer transition-transform hover:scale-105"
                          style={{
                            backgroundColor: shade.color,
                            border: '3px solid var(--bg)',
                            boxShadow: active
                              ? '0 0 0 2.5px var(--ink)'
                              : '0 0 0 1px var(--line)',
                          }}
                        />
                      );
                    })}
                  </div>
                </div>

                {/* Scented vs Unscented Variant Selector */}
                <div className="space-y-2">
                  <p className="text-sm font-semibold">
                    {tr('Line:', 'Dòng sản phẩm:')}{' '}
                    <span className="font-normal" style={{ color: 'var(--muted)' }}>
                      {getShadeScentSummary(selectedShade, effectiveScent, lang)}
                    </span>
                  </p>
                  <div className="grid grid-cols-2 gap-2.5">
                    {(['scented', 'unscented'] as const).map((line) => {
                      const allowed = line === 'scented' || unscentedSupported;
                      const active = effectiveScent === line;
                      return (
                        <button
                          key={line}
                          type="button"
                          disabled={!allowed}
                          onClick={() => setSelectedScent(line)}
                          className="py-3 px-3.5 rounded-2xl border text-left transition-colors disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
                          style={{
                            borderColor: active ? 'var(--ink)' : 'var(--line)',
                            backgroundColor: active ? 'var(--surface)' : 'transparent',
                            boxShadow: active ? '0 0 0 1px var(--ink)' : undefined,
                          }}
                        >
                          <span className="block text-sm font-bold">
                            {line === 'scented'
                              ? tr('Scented', 'Có mùi (Scented)')
                              : tr('Unscented', 'Không mùi (Unscented)')}
                          </span>
                          <span className="block text-[11.5px] mt-0.5" style={{ color: 'var(--muted)' }}>
                            {!allowed
                              ? tr('Not available for Salty Tan', 'Không có cho Salty Tan')
                              : line === 'scented'
                              ? lang === 'vi'
                                ? activeShadeObj.scentNoteVi
                                : activeShadeObj.scentNoteEn
                              : tr('Fragrance-free formula', 'Công thức không hương liệu')}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 1-layer vs 2-layer preview strip */}
                <div
                  className="rounded-2xl border p-3.5 grid grid-cols-2 gap-3 text-xs"
                  style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--line)' }}
                >
                  <div>
                    <div
                      className="h-3 rounded-full mb-1.5"
                      style={{ backgroundColor: activeShadeObj.color }}
                    />
                    <b>{tr('1 layer · Sheer', '1 lớp · Trong nhẹ')}</b>
                  </div>
                  <div>
                    <div
                      className="h-3 rounded-full mb-1.5"
                      style={{ backgroundColor: activeShadeObj.twoLayerColor }}
                    />
                    <b>{tr('2 layers · Buildable', '2 lớp · Đậm bóng hơn')}</b>
                  </div>
                </div>
              </div>
            )}

            <div className="flex items-center gap-3 pt-2">
              <div
                className="inline-flex items-center rounded-full border h-12 px-1"
                style={{ borderColor: 'var(--line)', backgroundColor: 'var(--surface)' }}
              >
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label={tr('Decrease quantity', 'Giảm số lượng')}
                  className="w-10 h-10 inline-flex items-center justify-center cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-8 text-center text-sm font-bold tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                  aria-label={tr('Increase quantity', 'Tăng số lượng')}
                  className="w-10 h-10 inline-flex items-center justify-center cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAddToBag}
                className="flex-1 h-12 px-7 rounded-full inline-flex items-center justify-center gap-2 text-[15px] font-bold cursor-pointer transition-all hover:brightness-110"
                style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-ink)' }}
              >
                {justAdded ? (
                  <>
                    <Check className="w-4 h-4" />
                    {tr('Added to bag', 'Đã thêm vào giỏ')}
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4" />
                    {tr(
                      `Add to bag · $${product.price * quantity}`,
                      `Thêm vào giỏ · $${product.price * quantity}`
                    )}
                  </>
                )}
              </button>
            </div>

            <div className="divide-y border-y pt-2" style={{ borderColor: 'var(--line)' }}>
              {accordions.map((acc) => {
                const open = openAccordion === acc.id;
                return (
                  <div key={acc.id} style={{ borderColor: 'var(--line)' }}>
                    <button
                      type="button"
                      onClick={() => setOpenAccordion(open ? '' : acc.id)}
                      aria-expanded={open}
                      className="w-full py-4 flex items-center justify-between text-left font-display font-semibold text-[17px] cursor-pointer"
                    >
                      <span>{acc.title}</span>
                      <span className="text-xl leading-none" style={{ color: 'var(--accent)' }}>
                        {open ? '–' : '+'}
                      </span>
                    </button>
                    {open && (
                      <p className="pb-4 text-[14.5px] leading-relaxed" style={{ color: 'var(--muted)' }}>
                        {acc.content}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <section className="mt-20 pt-14 border-t" style={{ borderColor: 'var(--line)' }}>
          <h2 className="font-display font-extrabold text-[clamp(24px,3.4vw,34px)] mb-8">
            {tr('You may also like', 'Có thể bạn sẽ thích')}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {relatedProducts.map((rel) => {
              const relVi = ITEM_DETAIL_VI[rel.id];
              const relTitle = lang === 'vi' && relVi ? relVi.title : rel.title;
              return (
                <button
                  key={rel.id}
                  type="button"
                  onClick={() => onOpenProduct(rel.id)}
                  className="text-left rounded-3xl border overflow-hidden cursor-pointer transition-transform hover:-translate-y-0.5 flex flex-col"
                  style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--line)' }}
                >
                  <div className="aspect-square overflow-hidden" style={{ backgroundColor: '#EAE4DD' }}>
                    <img
                      src={rel.image}
                      alt={relTitle}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                      style={{ objectPosition: rel.imagePosition }}
                    />
                  </div>
                  <div className="p-4 flex items-baseline justify-between gap-2">
                    <span className="font-display font-bold text-[15px] truncate">
                      {relTitle}
                    </span>
                    <span className="font-display font-bold text-[14.5px] tabular-nums shrink-0">
                      ${rel.price}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
