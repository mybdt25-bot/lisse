import { useState } from 'react';
import { X } from 'lucide-react';
import {
  APPENDIX_DATA,
  FINANCIAL_DATA,
  OPERATIONS_DATA,
  RISKS_DATA,
  TEAM_DATA,
} from '../data/businessPlanData';
import { useLanguage } from './LanguageContext';

type PlanTab = 'ops' | 'fin' | 'team' | 'risk' | 'appendix' | 'all';

const TABS: { id: PlanTab; en: string; vi: string }[] = [
  { id: 'ops', en: 'How we operate', vi: 'Vận hành & Kênh' },
  { id: 'fin', en: 'Pricing & Outlook', vi: 'Giá & Dự phóng' },
  { id: 'team', en: 'Our team', vi: 'Đội ngũ' },
  { id: 'risk', en: 'Trust & Safety', vi: 'Tin cậy & Pháp lý' },
  { id: 'appendix', en: 'Policies & Gallery', vi: 'Chính sách & Ảnh' },
  { id: 'all', en: 'View all', vi: 'Xem tất cả' },
];

export function BusinessPlanSection() {
  const { lang, tr } = useLanguage();
  const [activeTab, setActiveTab] = useState<PlanTab>('team');
  const [lightbox, setLightbox] = useState<{ src: string; caption: string } | null>(null);

  const show = (id: Exclude<PlanTab, 'all'>) => activeTab === 'all' || activeTab === id;

  const totalUnits = FINANCIAL_DATA.salesForecast.reduce((s, q) => s + q.units, 0);
  const totalRevenue = FINANCIAL_DATA.salesForecast.reduce((s, q) => s + q.revenue, 0);

  return (
    <section
      id="plan"
      className="py-20 lg:py-24 border-t"
      style={{ backgroundColor: 'var(--bg)', borderColor: 'var(--line)' }}
    >
      <div className="max-w-[1120px] mx-auto px-6">
        <div className="max-w-[68ch] mb-8">
          <h2 className="font-display font-extrabold text-[clamp(30px,4.5vw,48px)] leading-[1.06]">
            {tr('About lisse & how we work.', 'Về lisse & cách chúng tôi vận hành.')}
          </h2>
          <p className="mt-3 text-[16.5px]" style={{ color: 'var(--muted)' }}>
            {tr(
              'Honest transparency from our five-member team in Ho Chi Minh City: sourcing, pricing principles, privacy compliance, and our official photo archive.',
              'Sự minh bạch từ đội ngũ 5 thành viên tại TP.HCM: cách vận hành đơn hàng, nguyên tắc định giá, bảo mật dữ liệu và bộ sưu tập hình ảnh thực tế.'
            )}
          </p>
        </div>

        <div
          className="inline-flex flex-wrap gap-1 p-1 rounded-2xl border mb-10"
          style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--line)' }}
          role="tablist"
          aria-label={tr('About lisse sections', 'Các mục thông tin về lisse')}
        >
          {TABS.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className="px-3.5 py-2 rounded-xl text-[13.5px] font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                style={{
                  backgroundColor: active ? 'var(--accent)' : 'transparent',
                  color: active ? 'var(--accent-ink)' : 'var(--muted)',
                }}
              >
                {lang === 'vi' ? tab.vi : tab.en}
              </button>
            );
          })}
        </div>

        <div className="space-y-12">
          {/* Team */}
          {show('team') && (
            <div
              className="rounded-3xl border p-6 sm:p-9 space-y-8"
              style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--line)' }}
            >
              <div>
                <h3 className="font-display font-extrabold text-[26px] sm:text-[32px] leading-tight">
                  {tr('Our store team', 'Đội ngũ vận hành lisse')}
                </h3>
                <p className="mt-2 max-w-[66ch] text-[15.5px]" style={{ color: 'var(--muted)' }}>
                  {TEAM_DATA.intro[lang]}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                {TEAM_DATA.storeTeam.map((member) => (
                  <div
                    key={member.name}
                    className="rounded-2xl p-5 border flex flex-col justify-between"
                    style={{ backgroundColor: 'var(--bg)', borderColor: 'var(--line)' }}
                  >
                    <div>
                      <b className="block font-display text-[19px]">{member.name}</b>
                      <p
                        className="text-[12.5px] font-semibold mt-0.5"
                        style={{ color: 'var(--accent)' }}
                      >
                        {member.role[lang]}
                      </p>
                      <p className="mt-2 text-[13.5px] leading-relaxed" style={{ color: 'var(--muted)' }}>
                        {member.focus[lang]}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div
                className="pt-6 border-t text-[14.5px] leading-relaxed"
                style={{ borderColor: 'var(--line)', color: 'var(--muted)' }}
              >
                <b className="text-[var(--ink)]">{tr('About the Rhode brand: ', 'Về thương hiệu Rhode: ')}</b>
                {TEAM_DATA.brandOrigin[lang]}
              </div>
            </div>
          )}

          {/* Operations & Channels */}
          {show('ops') && (
            <div
              className="rounded-3xl border p-6 sm:p-9 space-y-8"
              style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--line)' }}
            >
              <div>
                <h3 className="font-display font-extrabold text-[26px] sm:text-[32px] leading-tight">
                  {tr('Operations & channels', 'Vận hành & Kênh kết nối')}
                </h3>
                <p className="mt-2 max-w-[64ch] text-[15.5px]" style={{ color: 'var(--muted)' }}>
                  {OPERATIONS_DATA.intro[lang]}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-4">
                  <h4 className="font-display font-semibold text-[19px]">
                    {tr('Storefront & privacy', 'Cửa hàng & Bảo mật')}
                  </h4>
                  {OPERATIONS_DATA.tech.map((entry) => (
                    <div
                      key={entry.label.en}
                      className="pt-3 border-t"
                      style={{ borderColor: 'var(--line)' }}
                    >
                      <b className="block text-[15px]">{entry.label[lang]}</b>
                      <p className="mt-1 text-[14px]" style={{ color: 'var(--muted)' }}>
                        {entry.detail[lang]}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="space-y-4">
                  <h4 className="font-display font-semibold text-[19px]">
                    {tr('Fulfillment & delivery', 'Xử lý đơn & Giao nhận')}
                  </h4>
                  {OPERATIONS_DATA.fulfillment.map((entry) => (
                    <div
                      key={entry.label.en}
                      className="pt-3 border-t"
                      style={{ borderColor: 'var(--line)' }}
                    >
                      <b className="block text-[15px]">{entry.label[lang]}</b>
                      <p className="mt-1 text-[14px]" style={{ color: 'var(--muted)' }}>
                        {entry.detail[lang]}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="space-y-4">
                  <h4 className="font-display font-semibold text-[19px]">
                    {tr('Customer care', 'Chăm sóc khách hàng')}
                  </h4>
                  {OPERATIONS_DATA.service.map((entry) => (
                    <div
                      key={entry.label.en}
                      className="pt-3 border-t"
                      style={{ borderColor: 'var(--line)' }}
                    >
                      <b className="block text-[15px]">{entry.label[lang]}</b>
                      <p className="mt-1 text-[14px]" style={{ color: 'var(--muted)' }}>
                        {entry.detail[lang]}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-6 border-t" style={{ borderColor: 'var(--line)' }}>
                <h4 className="font-display font-semibold text-[19px] mb-4">
                  {tr('Community & marketing channels', 'Kênh truyền thông & hỗ trợ')}
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {OPERATIONS_DATA.channels.map((ch) => (
                    <div
                      key={ch.name}
                      className="rounded-2xl p-4 border"
                      style={{ backgroundColor: 'var(--bg)', borderColor: 'var(--line)' }}
                    >
                      <b className="block font-display text-[17px]">{ch.name}</b>
                      <p className="mt-1 text-[13.5px]" style={{ color: 'var(--muted)' }}>
                        {ch.role[lang]}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Pricing & Sales Outlook */}
          {show('fin') && (
            <div
              className="rounded-3xl border p-6 sm:p-9 space-y-8"
              style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--line)' }}
            >
              <div>
                <h3 className="font-display font-extrabold text-[26px] sm:text-[32px] leading-tight">
                  {tr('Pricing & Year 1 outlook', 'Định giá & Mục tiêu năm đầu')}
                </h3>
                <p className="mt-2 max-w-[66ch] text-[15px]" style={{ color: 'var(--muted)' }}>
                  {FINANCIAL_DATA.note[lang]}
                </p>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {FINANCIAL_DATA.metrics.map((m) => (
                  <div
                    key={m.label.en}
                    className="rounded-2xl p-5 border"
                    style={{ backgroundColor: 'var(--bg)', borderColor: 'var(--line)' }}
                  >
                    <span className="text-[12.5px] font-medium" style={{ color: 'var(--muted)' }}>
                      {m.label[lang]}
                    </span>
                    <b className="block font-display font-extrabold text-[28px] mt-1 tabular-nums">
                      {m.value}
                    </b>
                    <span className="text-[12.5px]" style={{ color: 'var(--muted)' }}>
                      {m.sub[lang]}
                    </span>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {FINANCIAL_DATA.pricingStrategy.map((p) => (
                  <div
                    key={p.element.en}
                    className="rounded-2xl p-5 border"
                    style={{ backgroundColor: 'var(--bg)', borderColor: 'var(--line)' }}
                  >
                    <b className="block font-display text-[17px]">{p.element[lang]}</b>
                    <p className="mt-1 text-[14px]" style={{ color: 'var(--muted)' }}>
                      {p.approach[lang]}
                    </p>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t" style={{ borderColor: 'var(--line)' }}>
                <h4 className="font-display font-semibold text-[19px] mb-3">
                  {tr('Quarterly planning target', 'Lộ trình mục tiêu theo quý')}
                </h4>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm border-collapse min-w-[580px] tabular-nums">
                    <thead>
                      <tr className="border-b text-left" style={{ borderColor: 'var(--line)' }}>
                        <th className="py-2.5 pr-4 font-semibold">{tr('Quarter', 'Quý')}</th>
                        <th className="py-2.5 px-3 font-semibold">{tr('Key focus', 'Trọng tâm')}</th>
                        <th className="py-2.5 px-3 font-semibold text-right">{tr('Share', 'Tỷ trọng')}</th>
                        <th className="py-2.5 px-3 font-semibold text-right">{tr('Units', 'Số tuýp')}</th>
                        <th className="py-2.5 pl-3 font-semibold text-right">{tr('Target sales', 'Doanh thu')}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y" style={{ borderColor: 'var(--line)' }}>
                      {FINANCIAL_DATA.salesForecast.map((q) => (
                        <tr key={q.quarter} style={{ borderColor: 'var(--line)' }}>
                          <td className="py-3 pr-4 font-semibold">{q.quarter}</td>
                          <td className="py-3 px-3" style={{ color: 'var(--muted)' }}>
                            {q.focus[lang]}
                          </td>
                          <td className="py-3 px-3 text-right">{q.share}</td>
                          <td className="py-3 px-3 text-right">{q.units.toLocaleString()}</td>
                          <td className="py-3 pl-3 text-right font-semibold">
                            ${q.revenue.toLocaleString()}
                          </td>
                        </tr>
                      ))}
                      <tr className="border-t-2 font-bold" style={{ borderColor: 'var(--ink)' }}>
                        <td className="py-3 pr-4">{tr('Year 1 Total', 'Tổng cả năm')}</td>
                        <td className="py-3 px-3" style={{ color: 'var(--muted)' }}>
                          {tr('Planning scenario at $20 reference price', 'Kịch bản tham chiếu ở mức $20/tuýp')}
                        </td>
                        <td className="py-3 px-3 text-right">100%</td>
                        <td className="py-3 px-3 text-right">{totalUnits.toLocaleString()}</td>
                        <td className="py-3 pl-3 text-right" style={{ color: 'var(--accent)' }}>
                          ${totalRevenue.toLocaleString()}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Trust & Safety */}
          {show('risk') && (
            <div
              className="rounded-3xl border p-6 sm:p-9 space-y-6"
              style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--line)' }}
            >
              <div>
                <h3 className="font-display font-extrabold text-[26px] sm:text-[32px] leading-tight">
                  {tr('Trust, risks & compliance', 'Tin cậy, rủi ro & tuân thủ')}
                </h3>
                <p className="mt-2 max-w-[64ch] text-[15.5px]" style={{ color: 'var(--muted)' }}>
                  {tr(
                    'Addressing the real challenges of buying imported lip care online in Vietnam.',
                    'Chủ động giải quyết các rào cản thực tế khi mua son dưỡng nhập khẩu trực tuyến tại Việt Nam.'
                  )}
                </p>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-sm border-collapse min-w-[640px]">
                  <thead>
                    <tr className="border-b text-left" style={{ borderColor: 'var(--line)' }}>
                      <th className="py-3 pr-4 font-semibold">{tr('Focus area', 'Lĩnh vực')}</th>
                      <th className="py-3 px-3 font-semibold">{tr('Priority', 'Mức độ')}</th>
                      <th className="py-3 px-3 font-semibold">{tr('Challenge', 'Thách thức')}</th>
                      <th className="py-3 pl-3 font-semibold">
                        {tr('How we handle it', 'Cách chúng tôi xử lý')}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y" style={{ borderColor: 'var(--line)' }}>
                    {RISKS_DATA.map((row) => (
                      <tr
                        key={row.category.en}
                        className="align-top"
                        style={{ borderColor: 'var(--line)' }}
                      >
                        <td className="py-4 pr-4 font-semibold whitespace-nowrap">
                          {row.category[lang]}
                        </td>
                        <td
                          className="py-4 px-3 font-semibold whitespace-nowrap"
                          style={{ color: 'var(--accent)' }}
                        >
                          {row.severity[lang]}
                        </td>
                        <td className="py-4 px-3" style={{ color: 'var(--muted)' }}>
                          {row.risk[lang]}
                        </td>
                        <td className="py-4 pl-3">{row.mitigation[lang]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Policies & Photo Gallery */}
          {show('appendix') && (
            <div
              className="rounded-3xl border p-6 sm:p-9 space-y-8"
              style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--line)' }}
            >
              <div>
                <h3 className="font-display font-extrabold text-[26px] sm:text-[32px] leading-tight">
                  {tr('Policies & gallery', 'Chính sách & Hình ảnh')}
                </h3>
                <p className="mt-2 max-w-[64ch] text-[15.5px]" style={{ color: 'var(--muted)' }}>
                  {APPENDIX_DATA.intro[lang]}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {APPENDIX_DATA.documents.map((doc) => (
                  <div
                    key={doc.title.en}
                    className="rounded-2xl p-5 border"
                    style={{ backgroundColor: 'var(--bg)', borderColor: 'var(--line)' }}
                  >
                    <p className="text-[12px] font-medium" style={{ color: 'var(--accent)' }}>
                      {doc.meta[lang]}
                    </p>
                    <h4 className="font-display font-bold text-[18px] mt-1">
                      {doc.title[lang]}
                    </h4>
                    <p className="mt-1.5 text-[14px]" style={{ color: 'var(--muted)' }}>
                      {doc.detail[lang]}
                    </p>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t" style={{ borderColor: 'var(--line)' }}>
                <h4 className="font-display font-semibold text-[19px] mb-4">
                  {tr('Product photography', 'Thư viện ảnh sản phẩm')}
                </h4>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                  {APPENDIX_DATA.photos.map((photo) => {
                    const isContain = 'fit' in photo && photo.fit === 'contain';
                    return (
                      <button
                        key={photo.src}
                        type="button"
                        onClick={() =>
                          setLightbox({ src: photo.src, caption: photo.label[lang] })
                        }
                        className="text-left group cursor-pointer"
                      >
                        <div
                          className={`aspect-square rounded-2xl overflow-hidden border ${
                            isContain ? 'p-4 flex items-center justify-center' : ''
                          }`}
                          style={{
                            borderColor: 'var(--line)',
                            backgroundColor: isContain ? 'var(--bg)' : '#EAE4DD',
                          }}
                        >
                          <img
                            src={photo.src}
                            alt={photo.label[lang]}
                            referrerPolicy="no-referrer"
                            className={`w-full h-full transition-transform duration-300 group-hover:scale-105 ${
                              isContain ? 'object-contain' : 'object-cover'
                            }`}
                            style={{ objectPosition: photo.position }}
                          />
                        </div>
                        <span
                          className="block mt-1.5 text-[12.5px] leading-snug"
                          style={{ color: 'var(--muted)' }}
                        >
                          {photo.label[lang]}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {lightbox && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightbox(null)}
        >
          <div
            className="max-w-[780px] w-full rounded-3xl overflow-hidden border"
            style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--line)' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative bg-[#EAE4DD] max-h-[75vh] overflow-hidden flex items-center justify-center">
              <img
                src={lightbox.src}
                alt={lightbox.caption}
                referrerPolicy="no-referrer"
                className="w-full h-auto max-h-[75vh] object-contain"
              />
              <button
                type="button"
                onClick={() => setLightbox(null)}
                aria-label={tr('Close preview', 'Đóng ảnh')}
                className="absolute top-3 right-3 w-9 h-9 rounded-full bg-black/60 text-white inline-flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="px-5 py-3.5 text-sm font-medium">{lightbox.caption}</p>
          </div>
        </div>
      )}
    </section>
  );
}
