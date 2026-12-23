import { useState } from 'react';
import { X } from 'lucide-react';
import { RHODE_MEDIA, type ScentLine, SHADES, supportsScent } from '../data/rhodeData';
import { useLanguage } from './LanguageContext';

const INGREDIENTS_BI = [
  {
    nameEn: 'Peptides',
    nameVi: 'Peptides',
    detailEn: 'Signature lip-care ingredient highlighted by Rhode.',
    detailVi: 'Thành phần đặc trưng làm nên dòng son dưỡng Rhode.',
  },
  {
    nameEn: 'Shea butter',
    nameVi: 'Bơ hạt mỡ',
    detailEn: 'Hydrates and helps replenish dry lips.',
    detailVi: 'Dưỡng ẩm sâu và giúp làm dịu đôi môi khô.',
  },
  {
    nameEn: 'Vitamin E',
    nameVi: 'Vitamin E',
    detailEn: 'Supports soft, comfortable everyday wear.',
    detailVi: 'Giữ đôi môi êm ái và mềm mại mỗi ngày.',
  },
  {
    nameEn: 'Babassu & Cupuaçu',
    nameVi: 'Dầu Babassu & Bơ Cupuaçu',
    detailEn: 'Plant oils and seed butter for lasting glossy moisture.',
    detailVi: 'Dầu và bơ thực vật hỗ trợ khóa ẩm bền vững.',
  },
];

const JOURNEY_STEPS = [
  {
    step: '01',
    en: 'Discover',
    vi: 'Khám phá',
    detailEn: 'Explore real texture swatches, honest creator clips, and ingredient details.',
    detailVi: 'Xem chất son thực tế, đánh giá chân thật và bảng thành phần rõ ràng.',
  },
  {
    step: '02',
    en: 'Evaluate',
    vi: 'Tìm hiểu',
    detailEn: 'Compare 1-layer vs 2-layer shade payoff, Scented vs Unscented lines, and batch policies.',
    detailVi: 'So sánh độ lên màu 1–2 lớp, dòng Có mùi / Không mùi và chính sách xác thực lô hàng.',
  },
  {
    step: '03',
    en: 'Purchase',
    vi: 'Đặt hàng',
    detailEn: 'Add singles or Duo/Trio bundles with transparent shipping and flexible payment.',
    detailVi: 'Chọn son lẻ hoặc bộ Duo/Trio, xem rõ phí ship và thanh toán linh hoạt.',
  },
  {
    step: '04',
    en: 'Receive',
    vi: 'Nhận hàng',
    detailEn: 'Protective packaging, sealed tubes, and tracking updates across Vietnam.',
    detailVi: 'Đóng gói kỹ lưỡng, tuýp nguyên seal kèm mã theo dõi vận đơn toàn quốc.',
  },
  {
    step: '05',
    en: 'After-sales',
    vi: 'Đồng hành',
    detailEn: 'Direct support via email, Messenger, and Zalo plus loyalty points for repeat orders.',
    detailVi: 'Hỗ trợ qua email, Messenger, Zalo và tích điểm thành viên cho lần mua tiếp theo.',
  },
];

const JOURNAL_ARTICLES = [
  {
    id: 'layering',
    metaEn: 'Shade guide · 2 min read',
    metaVi: 'Cẩm nang màu · 2 phút đọc',
    titleEn: 'How to choose your everyday shade and build 1 to 2 layers',
    titleVi: 'Cách chọn màu son dùng hàng ngày và đánh chồng từ 1 đến 2 lớp',
    summaryEn:
      'Compare Ribbon, Toast, Salty Tan, and Raspberry Jelly across cool, neutral, and warm undertones without testing in person.',
    summaryVi:
      'So sánh Ribbon, Toast, Salty Tan và Raspberry Jelly theo từng tông da khi mua hàng trực tuyến.',
    bodyEn:
      'Peptide Lip Tint is formulated to look effortless on bare lips. Apply a single swipe for a sheer translucent tint that blends smoothly into your natural lip tone—ideal for Ribbon or Salty Tan during daytime routines. Wait a few seconds and tap a second layer onto the center of your lips for fuller colour intensity and a high-shine glossy glaze, especially striking with Toast and Raspberry Jelly.',
    bodyVi:
      'Peptide Lip Tint được thiết kế để dễ dùng ngay cả khi không trang điểm cầu kỳ. Thoa 1 lớp mỏng để sắc son tiệp tự nhiên vào màu môi thật—đặc biệt đẹp với Ribbon và Salty Tan khi đi học, đi làm. Khi cần nét nổi bật hơn, chờ vài giây rồi chồng thêm lớp thứ 2 ở lòng môi để tăng độ trong mọng và hiệu ứng bóng gương với Toast hoặc Raspberry Jelly.',
  },
  {
    id: 'authenticity',
    metaEn: 'Authenticity · 2 min read',
    metaVi: 'Kiểm chứng chính hãng · 2 phút đọc',
    titleEn: 'What to check when your 10 ml Rhode tube arrives',
    titleVi: 'Những điểm cần kiểm tra khi nhận tuýp Rhode Peptide Lip Tint 10 ml',
    summaryEn:
      'A transparent checklist covering intact outer carton seals, batch lot codes, tube printing, and safe lip-care storage.',
    summaryVi:
      'Danh sách kiểm tra hộp ngoài nguyên seal, mã lô sản xuất, chất lượng in ấn và cách bảo quản son dưỡng.',
    bodyEn:
      'Because authenticity is a top concern when shopping beauty online in Vietnam, every shipment from lisse leaves in protective outer packaging while preserving the original product box. Upon arrival, inspect the outer seal, verify the printed batch lot code matches the tube crimp, confirm crisp typography with net fill 10 ml / 0.3 fl oz, and store away from direct sunlight to protect the glossy gel texture.',
    bodyVi:
      'Hiểu rõ nỗi lo hàng giả khi mua mỹ phẩm trực tuyến, mọi đơn hàng tại lisse đều giữ nguyên hộp giấy gốc và đóng gói chống sốc cẩn thận. Khi nhận hàng, bạn hãy kiểm tra seal hộp, đối chiếu mã lô in trên vỏ hộp và phần ép đáy tuýp, xác nhận thông tin dung tích 10 ml / 0.3 fl oz sắc nét, sau đó bảo quản nơi thoáng mát tránh nắng trực tiếp để giữ chất gel bóng mịn.',
  },
];

const FAQ_BI = [
  {
    qEn: 'Is lisse the official Rhode store?',
    qVi: 'lisse có phải cửa hàng chính thức của Rhode không?',
    aEn: 'No. lisse is an independent online retailer in Vietnam offering authentic Rhode Peptide Lip Tint (10 ml), designed with clear product facts, batch checks, and transparent policies.',
    aVi: 'Không. lisse là nhà bán lẻ trực tuyến độc lập tại Việt Nam chuyên cung cấp Rhode Peptide Lip Tint 10 ml chính hãng, tập trung vào tính minh bạch thông tin và kiểm chứng nguồn gốc.',
  },
  {
    qEn: 'What is the difference between Scented and Unscented?',
    qVi: 'Dòng Scented (Có mùi) và Unscented (Không mùi) khác nhau thế nào?',
    aEn: 'Both share the exact same nourishing peptide formula and sheer glossy colour. Scented adds light signature notes — Ribbon (vanilla soft serve), Toast (toasty crème brûlée), Raspberry Jelly (ripe juicy raspberry), and Salty Tan (pineapple-coconut slushie). Unscented is fragrance-free and available for Ribbon, Toast, and Raspberry Jelly.',
    aVi: 'Cả hai đều chung công thức dưỡng peptides và sắc màu bóng trong trẻo. Bản Có mùi mang hương thơm dịu: Ribbon (kem vani), Toast (crème brûlée nướng), Raspberry Jelly (mâm xôi chín) và Salty Tan (đá xay dứa dừa). Bản Không mùi hoàn toàn không hương liệu, áp dụng cho Ribbon, Toast và Raspberry Jelly.',
  },
  {
    qEn: 'Does Salty Tan come in Unscented?',
    qVi: 'Màu Salty Tan có bản Không mùi (Unscented) không?',
    aEn: 'No. In our lineup, Salty Tan (soft mauve) is offered exclusively in the Scented line with a pineapple-coconut slushie scent.',
    aVi: 'Không. Trong danh mục của chúng tôi, màu Salty Tan (hồng mauve dịu nhẹ) chỉ có duy nhất dòng Có mùi (Scented) hương đá xay dứa dừa.',
  },
  {
    qEn: 'Why is the price shown as $20 (~520.000₫)?',
    qVi: 'Vì sao giá hiển thị là $20 (~520.000₫)?',
    aEn: 'USD $20 is Rhode and Sephora US’s published retail reference price for 10 ml. The VND estimate uses 26,000₫/USD for transparency; final delivery costs are always displayed clearly before checkout.',
    aVi: '$20 là giá bán lẻ tham chiếu công khai của Rhode và Sephora tại Mỹ cho tuýp 10 ml. Mức ước tính VNĐ tính theo tỷ giá 26.000₫/USD để bạn dễ hình dung; tổng phí giao hàng luôn hiện rõ trước khi xác nhận đơn.',
  },
  {
    qEn: 'How can I verify authenticity when ordering online?',
    qVi: 'Làm sao để yên tâm về hàng chính hãng khi mua online?',
    aEn: 'Every order includes original unopened packaging, intact seals, and batch lot verification. We also encourage honest customer reviews—both positive and negative—so you can buy with confidence.',
    aVi: 'Mỗi đơn hàng đều giữ nguyên hộp gốc, còn nguyên seal và có thông tin mã lô rõ ràng. Chúng tôi luôn khuyến khích đánh giá trung thực từ khách hàng để bạn an tâm lựa chọn.',
  },
  {
    qEn: 'What payment methods and shipping times apply in Vietnam?',
    qVi: 'Hỗ trợ thanh toán và giao hàng tại Việt Nam như thế nào?',
    aEn: 'We accept Bank Transfer, E-wallet (MoMo/ZaloPay), and Cash on Delivery (COD). Priority delivery in Ho Chi Minh City and Hanoi takes 1–2 business days; other provinces take 3–5 business days.',
    aVi: 'Hỗ trợ Chuyển khoản ngân hàng, Ví điện tử và Thanh toán khi nhận hàng (COD). Giao nhanh tại TP.HCM và Hà Nội trong 1–2 ngày làm việc, các tỉnh thành khác từ 3–5 ngày.',
  },
];

export function ProductSections() {
  const { lang, tr } = useLanguage();
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [readingArticleId, setReadingArticleId] = useState<string | null>(null);
  const [guideLine, setGuideLine] = useState<ScentLine>('scented');

  const activeArticle = JOURNAL_ARTICLES.find((a) => a.id === readingArticleId) || null;
  const visibleGuideShades =
    guideLine === 'unscented'
      ? SHADES.filter((s) => supportsScent(s.name, 'unscented'))
      : SHADES;

  return (
    <>
      {/* 1. Formula & Ingredients */}
      <section id="product" className="py-20 lg:py-24">
        <div className="max-w-[1120px] mx-auto px-6">
          <h2 className="font-display font-extrabold text-[clamp(30px,4.5vw,48px)] leading-[1.06]">
            {tr('Simple formula, transparent facts.', 'Công thức dưỡng môi minh bạch.')}
          </h2>
          <p className="mt-4 max-w-[60ch] text-[16.5px]" style={{ color: 'var(--muted)' }}>
            {tr(
              'Rhode Peptide Lip Tint is a nourishing 10 ml tinted lip balm—separate from untinted Lip Treatment—designed to hydrate dry lips while leaving sheer, buildable colour and a glossy finish.',
              'Rhode Peptide Lip Tint là son dưỡng có màu 10 ml—dòng sản phẩm riêng biệt với Lip Treatment không màu—giúp cấp ẩm, mang lại sắc màu trong trẻo và độ bóng mượt.'
            )}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-10">
            <figure
              className="relative aspect-[4/3] rounded-[28px] overflow-hidden border"
              style={{ borderColor: 'var(--line)', backgroundColor: '#EAE4DD' }}
            >
              <img
                src={RHODE_MEDIA.raspberrySwatch}
                alt="Peptide Lip Tint Raspberry Jelly swatch"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
              <figcaption
                className="absolute left-3.5 bottom-3.5 px-3.5 py-1.5 rounded-full text-[12.5px] font-medium backdrop-blur-md"
                style={{
                  backgroundColor: 'color-mix(in srgb, var(--surface) 90%, transparent)',
                  color: 'var(--ink)',
                }}
              >
                {tr('Non-sticky gel swatch', 'Chất gel mịn mượt')}
              </figcaption>
            </figure>

            <figure
              className="relative aspect-[4/3] rounded-[28px] overflow-hidden border"
              style={{ borderColor: 'var(--line)', backgroundColor: '#F3EFEA' }}
            >
              <img
                src={RHODE_MEDIA.tintSetIngredients}
                alt="Close-up editorial look showing glossy hydrated sheer lip finish"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
              <figcaption
                className="absolute left-3.5 bottom-3.5 px-3.5 py-1.5 rounded-full text-[12.5px] font-medium backdrop-blur-md"
                style={{
                  backgroundColor: 'color-mix(in srgb, var(--surface) 90%, transparent)',
                  color: 'var(--ink)',
                }}
              >
                {tr('Sheer everyday glaze', 'Độ bóng trong tự nhiên')}
              </figcaption>
            </figure>

            <figure
              className="relative aspect-[4/3] rounded-[28px] overflow-hidden border"
              style={{ borderColor: 'var(--line)', backgroundColor: '#3A2622' }}
            >
              <img
                src={RHODE_MEDIA.raspberryMacro}
                alt="Macro view of glossy deep berry formula"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
              <figcaption className="absolute left-3.5 bottom-3.5 px-3.5 py-1.5 rounded-full text-[12.5px] font-medium bg-black/55 text-white backdrop-blur-md">
                {tr('High-shine glossy finish', 'Hiệu ứng bóng cao tự nhiên')}
              </figcaption>
            </figure>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-10">
            {INGREDIENTS_BI.map((item) => (
              <div
                key={item.nameEn}
                className="rounded-2xl p-5 border"
                style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--line)' }}
              >
                <h3 className="font-display font-bold text-[19px]">
                  {lang === 'vi' ? item.nameVi : item.nameEn}
                </h3>
                <p className="mt-1.5 text-[14.5px]" style={{ color: 'var(--muted)' }}>
                  {lang === 'vi' ? item.detailVi : item.detailEn}
                </p>
              </div>
            ))}
          </div>

          {/* Packaging & Recyclable Tube */}
          <div
            className="mt-10 rounded-[32px] border p-6 sm:p-8 grid grid-cols-1 md:grid-cols-[200px_1fr] gap-6 sm:gap-10 items-center"
            style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--line)' }}
          >
            <div
              className="rounded-2xl p-5 flex items-center justify-center h-[210px]"
              style={{ backgroundColor: 'var(--bg)' }}
            >
              <img
                src={RHODE_MEDIA.packagingRecycling}
                alt={tr(
                  'Recyclable 10 ml squeeze tube and outer paperboard carton diagram',
                  'Minh họa tuýp 10 ml và hộp giấy gốc có thể tái chế'
                )}
                referrerPolicy="no-referrer"
                className="max-h-full w-auto object-contain"
              />
            </div>

            <div className="space-y-2.5">
              <p className="text-[12.5px] font-medium" style={{ color: 'var(--accent)' }}>
                {tr('Original carton · 10 ml recyclable tube', 'Hộp gốc nguyên seal · Tuýp 10 ml tái chế')}
              </p>
              <h3 className="font-display font-extrabold text-[24px] sm:text-[28px] leading-tight">
                {tr('Minimalist packaging, built for easy recycling & batch checks.', 'Bao bì tối giản, dễ kiểm chứng mã lô & tái chế.')}
              </h3>
              <p className="text-[15px] max-w-[60ch] leading-relaxed" style={{ color: 'var(--muted)' }}>
                {tr(
                  'Every tube ships inside its original sealed paperboard box with matching batch lot numbers so you can verify authenticity on arrival. Once finished, rinse and recycle the tube and outer carton separately.',
                  'Mỗi sản phẩm đều giữ nguyên hộp giấy gốc nguyên seal với mã lô trùng khớp để bạn dễ dàng kiểm tra khi nhận hàng. Sau khi dùng hết, bạn có thể tách riêng hộp giấy và tuýp để tái chế đúng cách.'
                )}
              </p>
            </div>
          </div>

          <p className="mt-5 text-[13.5px]" style={{ color: 'var(--muted)' }}>
            {tr(
              'Cosmetic product description based on published Rhode & Sephora listings; formulations may vary by shade. No medical or therapeutic claims.',
              'Thông tin mỹ phẩm dựa trên công bố từ Rhode & Sephora; công thức có thể thay đổi nhẹ theo từng màu. Không mang tính điều trị y khoa.'
            )}
          </p>
        </div>
      </section>

      {/* 2. Shade Guide & Scented / Unscented Lines */}
      <section
        id="shades"
        className="py-20 lg:py-24 border-y"
        style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--line)' }}
      >
        <div className="max-w-[1120px] mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-[62ch]">
              <h2 className="font-display font-extrabold text-[clamp(30px,4.5vw,48px)] leading-[1.06]">
                {tr('Four core shades, on real lips.', 'Bảng 4 màu chủ lực trên môi thực tế.')}
              </h2>
              <p className="mt-3 text-[16.5px]" style={{ color: 'var(--muted)' }}>
                {tr(
                  'Compare real on-lips looks and one-layer sheer wash versus two-layer buildable depth across Scented and Unscented lines.',
                  'Xem ảnh lên môi thực tế và so sánh 1 lớp trong nhẹ với 2 lớp bóng đậm hơn trên hai dòng Có mùi (Scented) và Không mùi (Unscented).'
                )}
              </p>
            </div>

            <div
              className="inline-flex items-center gap-1 p-1 rounded-2xl border self-start md:self-auto"
              style={{ backgroundColor: 'var(--bg)', borderColor: 'var(--line)' }}
              role="tablist"
              aria-label={tr('Switch between Scented and Unscented shades', 'Chuyển đổi dòng Có mùi và Không mùi')}
            >
              <button
                type="button"
                role="tab"
                aria-selected={guideLine === 'scented'}
                onClick={() => setGuideLine('scented')}
                className="px-4 py-2 rounded-xl text-[13.5px] font-semibold whitespace-nowrap cursor-pointer transition-colors"
                style={{
                  backgroundColor: guideLine === 'scented' ? 'var(--accent)' : 'transparent',
                  color: guideLine === 'scented' ? 'var(--accent-ink)' : 'var(--muted)',
                }}
              >
                {tr('Scented · 4 shades', 'Có mùi · 4 màu')}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={guideLine === 'unscented'}
                onClick={() => setGuideLine('unscented')}
                className="px-4 py-2 rounded-xl text-[13.5px] font-semibold whitespace-nowrap cursor-pointer transition-colors"
                style={{
                  backgroundColor: guideLine === 'unscented' ? 'var(--accent)' : 'transparent',
                  color: guideLine === 'unscented' ? 'var(--accent-ink)' : 'var(--muted)',
                }}
              >
                {tr('Unscented · 3 shades', 'Không mùi · 3 màu')}
              </button>
            </div>
          </div>

          <div
            className={`grid grid-cols-1 md:grid-cols-2 ${
              visibleGuideShades.length === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-4'
            } gap-4`}
          >
            {visibleGuideShades.map((shade) => (
              <div
                key={shade.name}
                className="rounded-3xl border overflow-hidden flex flex-col justify-between"
                style={{ backgroundColor: 'var(--bg)', borderColor: 'var(--line)' }}
              >
                <div>
                  <div
                    className="aspect-square overflow-hidden border-b"
                    style={{ borderColor: 'var(--line)', backgroundColor: '#EAE4DD' }}
                  >
                    <img
                      src={shade.modelImage}
                      alt={`${shade.name} on-lips finish preview`}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                      style={{ objectPosition: shade.modelImagePosition }}
                    />
                  </div>

                  <div className="p-5">
                    <h3 className="font-display font-bold text-[20px]">{shade.name}</h3>
                    <p className="text-[13px] font-medium mt-0.5" style={{ color: 'var(--accent)' }}>
                      {lang === 'vi' ? shade.undertoneVi : shade.undertoneEn}
                    </p>

                    <div className="mt-4 space-y-2.5 text-xs">
                      <div>
                        <div
                          className="h-3.5 rounded-full mb-1"
                          style={{ backgroundColor: shade.color }}
                        />
                        <span style={{ color: 'var(--muted)' }}>
                          {tr('1 layer · Sheer hint', '1 lớp · Màu trong nhẹ')}
                        </span>
                      </div>
                      <div>
                        <div
                          className="h-3.5 rounded-full mb-1"
                          style={{ backgroundColor: shade.twoLayerColor }}
                        />
                        <span style={{ color: 'var(--muted)' }}>
                          {tr('2 layers · Buildable gloss', '2 lớp · Đậm bóng rõ nét')}
                        </span>
                      </div>
                    </div>

                    <p className="mt-4 text-[13.5px] leading-relaxed" style={{ color: 'var(--ink)' }}>
                      {lang === 'vi' ? shade.skinToneVi : shade.skinToneEn}
                    </p>
                  </div>
                </div>

                <p className="text-[12px] px-5 py-3.5 border-t" style={{ borderColor: 'var(--line)', color: 'var(--muted)' }}>
                  {guideLine === 'unscented'
                    ? tr('Unscented · Fragrance-free', 'Không mùi · Không hương liệu')
                    : `${
                        shade.name === 'Salty Tan'
                          ? tr('Scented only', 'Chỉ bản có mùi')
                          : tr('Scented', 'Có mùi')
                      }: ${lang === 'vi' ? shade.scentNoteVi : shade.scentNoteEn}`}
                </p>
              </div>
            ))}
          </div>

          {guideLine === 'unscented' && (
            <p className="mt-5 text-[13.5px]" style={{ color: 'var(--muted)' }}>
              {tr(
                'Salty Tan (soft mauve) is only offered in the Scented line with a pineapple-coconut slushie scent.',
                'Lưu ý: Màu Salty Tan (hồng mauve dịu nhẹ) chỉ có phiên bản Có mùi (hương đá xay dứa dừa), không có bản Không mùi.'
              )}
            </p>
          )}
        </div>
      </section>

      {/* 3. Customer Journey & Authenticity */}
      <section id="journey" className="py-20 lg:py-24">
        <div className="max-w-[1120px] mx-auto px-6">
          <div className="max-w-[62ch] mb-10">
            <h2 className="font-display font-extrabold text-[clamp(30px,4.5vw,48px)] leading-[1.06]">
              {tr('Transparent from discovery to delivery.', 'Minh bạch từ lúc tìm hiểu đến khi nhận hàng.')}
            </h2>
            <p className="mt-3 text-[16.5px]" style={{ color: 'var(--muted)' }}>
              {tr(
                'Designed around what beauty shoppers care about most: genuine products, clear pricing, reliable Vietnam delivery, and responsive after-sales care.',
                'Xây dựng xoay quanh trải nghiệm thực tế: hàng chính hãng rõ lô, giá niêm yết minh bạch, giao nhanh tại Việt Nam và chăm sóc tận tâm sau khi mua.'
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {JOURNEY_STEPS.map((item) => (
              <div
                key={item.step}
                className="pt-4 border-t-2"
                style={{ borderColor: 'var(--accent)' }}
              >
                <span className="text-xs font-bold tabular-nums" style={{ color: 'var(--accent)' }}>
                  {item.step}
                </span>
                <h3 className="mt-1 font-display font-bold text-[19px]">
                  {lang === 'vi' ? item.vi : item.en}
                </h3>
                <p className="mt-1.5 text-[14px]" style={{ color: 'var(--muted)' }}>
                  {lang === 'vi' ? item.detailVi : item.detailEn}
                </p>
              </div>
            ))}
          </div>

          {/* Lip-Care Journal (Content Marketing) */}
          <div className="mt-16 pt-12 border-t" style={{ borderColor: 'var(--line)' }}>
            <h3 className="font-display font-extrabold text-[26px] sm:text-[32px] mb-6">
              {tr('Lip-care journal', 'Cẩm nang chăm sóc môi')}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {JOURNAL_ARTICLES.map((art) => (
                <article
                  key={art.id}
                  className="rounded-3xl border p-6 flex flex-col justify-between gap-4"
                  style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--line)' }}
                >
                  <div>
                    <p className="text-[12.5px] font-medium" style={{ color: 'var(--muted)' }}>
                      {lang === 'vi' ? art.metaVi : art.metaEn}
                    </p>
                    <h4 className="mt-1.5 font-display font-bold text-[21px] leading-snug">
                      {lang === 'vi' ? art.titleVi : art.titleEn}
                    </h4>
                    <p className="mt-2 text-[14.5px]" style={{ color: 'var(--muted)' }}>
                      {lang === 'vi' ? art.summaryVi : art.summaryEn}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setReadingArticleId(art.id)}
                    className="self-start text-sm font-semibold hover:underline cursor-pointer"
                    style={{ color: 'var(--accent)' }}
                  >
                    {tr('Read article →', 'Đọc bài viết →')}
                  </button>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. FAQ */}
      <section
        id="faq"
        className="py-20 lg:py-24 border-t"
        style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--line)' }}
      >
        <div className="max-w-[1120px] mx-auto px-6">
          <h2 className="font-display font-extrabold text-[clamp(30px,4.5vw,48px)] leading-[1.06]">
            {tr('Good to know.', 'Câu hỏi thường gặp.')}
          </h2>
          <div className="mt-9 max-w-[780px] divide-y border-y" style={{ borderColor: 'var(--line)' }}>
            {FAQ_BI.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.qEn} style={{ borderColor: 'var(--line)' }}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left font-display font-semibold text-[18.5px] cursor-pointer"
                  >
                    <span>{lang === 'vi' ? item.qVi : item.qEn}</span>
                    <span
                      className="text-[24px] leading-none shrink-0"
                      style={{ color: 'var(--accent)' }}
                    >
                      {isOpen ? '–' : '+'}
                    </span>
                  </button>
                  {isOpen && (
                    <p className="pb-5 text-[15px] leading-relaxed" style={{ color: 'var(--muted)' }}>
                      {lang === 'vi' ? item.aVi : item.aEn}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Article Reader Modal */}
      {activeArticle && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          onClick={() => setReadingArticleId(null)}
        >
          <div
            className="max-w-[640px] w-full rounded-3xl border p-6 sm:p-8 space-y-4"
            style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--line)', color: 'var(--ink)' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium" style={{ color: 'var(--accent)' }}>
                  {lang === 'vi' ? activeArticle.metaVi : activeArticle.metaEn}
                </p>
                <h3 className="mt-1 font-display font-extrabold text-[24px] leading-tight">
                  {lang === 'vi' ? activeArticle.titleVi : activeArticle.titleEn}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setReadingArticleId(null)}
                aria-label={tr('Close article', 'Đóng bài viết')}
                className="w-9 h-9 rounded-full border inline-flex items-center justify-center shrink-0 cursor-pointer"
                style={{ borderColor: 'var(--line)' }}
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-[15.5px] leading-relaxed" style={{ color: 'var(--muted)' }}>
              {lang === 'vi' ? activeArticle.bodyVi : activeArticle.bodyEn}
            </p>
            <div className="pt-3 flex justify-end">
              <button
                type="button"
                onClick={() => setReadingArticleId(null)}
                className="px-5 py-2 rounded-full text-sm font-semibold cursor-pointer"
                style={{ backgroundColor: 'var(--ink)', color: 'var(--bg)' }}
              >
                {tr('Close', 'Đóng')}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
