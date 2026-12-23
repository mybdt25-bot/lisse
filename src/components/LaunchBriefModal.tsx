import { X } from 'lucide-react';
import {
  OPERATIONS_DATA,
  RISKS_DATA,
  TEAM_DATA,
} from '../data/businessPlanData';
import { useLanguage } from './LanguageContext';

interface LaunchBriefModalProps {
  open: boolean;
  onClose: () => void;
  onNavigate?: (hash: string) => void;
}

export function LaunchBriefModal({ open, onClose, onNavigate }: LaunchBriefModalProps) {
  const { lang, tr } = useLanguage();
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="brief-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[740px] max-h-[88vh] overflow-y-auto rounded-3xl border p-6 sm:p-8 space-y-6"
        style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--line)', color: 'var(--ink)' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 id="brief-title" className="font-display font-extrabold text-[28px] leading-tight">
              {tr('Company overview', 'Tổng quan thương hiệu')}
            </h2>
            <p className="mt-2 text-[15px]" style={{ color: 'var(--muted)' }}>
              {tr(
                'A quick look at our fulfillment operations, financial outlook, leadership team, and quality commitments.',
                'Tổng quan nhanh về vận hành giao nhận, cơ cấu tài chính, đội ngũ lãnh đạo và tiêu chuẩn chất lượng.'
              )}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={tr('Close modal', 'Đóng')}
            className="w-9 h-9 rounded-full border inline-flex items-center justify-center shrink-0 cursor-pointer"
            style={{ borderColor: 'var(--line)' }}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-sm">
          <div className="rounded-2xl p-4 border" style={{ backgroundColor: 'var(--bg)', borderColor: 'var(--line)' }}>
            <b className="font-display text-[17px]">{tr('Operations', 'Vận hành')}</b>
            <p className="mt-1" style={{ color: 'var(--muted)' }}>
              {OPERATIONS_DATA.intro[lang]}
            </p>
          </div>
          <div className="rounded-2xl p-4 border" style={{ backgroundColor: 'var(--bg)', borderColor: 'var(--line)' }}>
            <b className="font-display text-[17px]">{tr('Pricing & Outlook', 'Giá & Dự phóng')}</b>
            <p className="mt-1" style={{ color: 'var(--muted)' }}>
              {tr('Reference price:', 'Giá tham chiếu:')} <b>$20</b> · 4,350 {tr('units/year target', 'tuýp/năm')} · <b>$87,000</b>
            </p>
          </div>
          <div className="rounded-2xl p-4 border" style={{ backgroundColor: 'var(--bg)', borderColor: 'var(--line)' }}>
            <b className="font-display text-[17px]">{tr('Our team', 'Đội ngũ')}</b>
            <p className="mt-1" style={{ color: 'var(--muted)' }}>
              {TEAM_DATA.storeTeam.map((l) => l.name).join(' · ')}
            </p>
          </div>
          <div className="rounded-2xl p-4 border" style={{ backgroundColor: 'var(--bg)', borderColor: 'var(--line)' }}>
            <b className="font-display text-[17px]">{tr('Trust & Compliance', 'Tin cậy & Pháp lý')}</b>
            <p className="mt-1" style={{ color: 'var(--muted)' }}>
              {RISKS_DATA.map((r) => r.category[lang]).join(' · ')}
            </p>
          </div>
        </div>

        <div className="pt-4 border-t flex flex-wrap items-center justify-end gap-3" style={{ borderColor: 'var(--line)' }}>
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-full text-sm font-semibold border cursor-pointer"
            style={{ borderColor: 'var(--line)' }}
          >
            {tr('Close', 'Đóng')}
          </button>
          <a
            href="#plan"
            onClick={(e) => {
              onClose();
              if (onNavigate) {
                e.preventDefault();
                onNavigate('#plan');
              }
            }}
            className="px-5 py-2.5 rounded-full text-sm font-bold"
            style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-ink)' }}
          >
            {tr('View full company details', 'Xem chi tiết vận hành')}
          </a>
        </div>
      </div>
    </div>
  );
}
