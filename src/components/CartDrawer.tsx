import { type FormEvent, useState } from 'react';
import { Check, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { formatVnd } from '../data/rhodeData';
import { useCart } from './CartContext';
import { useLanguage } from './LanguageContext';

const FREE_SHIPPING_THRESHOLD = 38;

export function CartDrawer() {
  const {
    items,
    isOpen,
    totalItems,
    subtotal,
    closeCart,
    updateQuantity,
    removeItem,
    clearCart,
  } = useCart();
  const { lang, tr } = useLanguage();

  const [step, setStep] = useState<'bag' | 'checkout' | 'done'>('bag');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState<'hcmc' | 'hanoi' | 'other'>('hcmc');
  const [address, setAddress] = useState('');
  const [payment, setPayment] = useState<'cod' | 'bank' | 'ewallet'>('cod');
  const [marketingOptIn, setMarketingOptIn] = useState(false);
  const [orderId, setOrderId] = useState('');
  const [formError, setFormError] = useState<string | null>(null);

  if (!isOpen) return null;

  const remainingForFree = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progressPct = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);
  const shippingFee = subtotal >= FREE_SHIPPING_THRESHOLD || subtotal === 0 ? 0 : city === 'other' ? 3 : 2;
  const total = subtotal + shippingFee;

  const handleClose = () => {
    closeCart();
    if (step === 'done') {
      setStep('bag');
    }
  };

  const handleCheckoutSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormError(null);
    if (!name.trim() || !phone.trim() || !address.trim()) {
      setFormError(
        tr(
          'Please fill in your name, phone number, and delivery address.',
          'Vui lòng điền đầy đủ họ tên, số điện thoại và địa chỉ giao hàng.'
        )
      );
      return;
    }
    const generated = `LS-${Math.floor(1000 + Math.random() * 9000)}`;
    setOrderId(generated);
    clearCart();
    setStep('done');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label={tr('Shopping bag', 'Giỏ hàng')}
      onClick={handleClose}
    >
      <aside
        className="w-full max-w-[440px] h-full flex flex-col border-l shadow-2xl"
        style={{
          backgroundColor: 'var(--bg)',
          borderColor: 'var(--line)',
          color: 'var(--ink)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="px-6 py-4 border-b flex items-center justify-between gap-4"
          style={{ borderColor: 'var(--line)' }}
        >
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5" />
            <h2 className="font-display font-bold text-[20px]">
              {step === 'bag'
                ? tr(`Bag (${totalItems})`, `Giỏ hàng (${totalItems})`)
                : step === 'checkout'
                ? tr('Checkout', 'Thanh toán')
                : tr('Order confirmed', 'Đặt hàng thành công')}
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label={tr('Close bag', 'Đóng giỏ hàng')}
            className="w-9 h-9 rounded-full inline-flex items-center justify-center border cursor-pointer"
            style={{ borderColor: 'var(--line)' }}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {step === 'bag' && items.length > 0 && (
          <div
            className="px-6 py-3 border-b text-xs"
            style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--line)' }}
          >
            <p className="font-medium mb-2">
              {remainingForFree === 0
                ? tr('You unlocked free domestic shipping.', 'Bạn được miễn phí giao hàng nội địa.')
                : tr(
                    `Add $${remainingForFree} more for free first-order shipping.`,
                    `Mua thêm $${remainingForFree} để được miễn phí vận chuyển.`
                  )}
            </p>
            <div
              className="w-full h-1.5 rounded-full overflow-hidden"
              style={{ backgroundColor: 'var(--soft)' }}
            >
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{ width: `${progressPct}%`, backgroundColor: 'var(--accent)' }}
              />
            </div>
          </div>
        )}

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {step === 'done' ? (
            <div className="py-12 text-center space-y-4">
              <div
                className="w-14 h-14 mx-auto rounded-full flex items-center justify-center"
                style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-ink)' }}
              >
                <Check className="w-7 h-7" />
              </div>
              <h3 className="font-display font-extrabold text-[26px]">
                {tr('Thank you for your order!', 'Cảm ơn bạn đã đặt hàng!')}
              </h3>
              <p className="text-sm max-w-[34ch] mx-auto" style={{ color: 'var(--muted)' }}>
                {tr(
                  `Order #${orderId} is confirmed. Original sealed packaging with batch code will be prepared for delivery${marketingOptIn ? ', and tips/updates will be sent as requested.' : '.'}`,
                  `Đơn hàng #${orderId} đã được ghi nhận. Sản phẩm nguyên seal kèm mã lô sẽ được đóng gói giao đến bạn${marketingOptIn ? ' và gửi cập nhật theo đăng ký.' : '.'}`
                )}
              </p>
              <div className="pt-4">
                <button
                  type="button"
                  onClick={handleClose}
                  className="px-7 py-3 rounded-full text-sm font-bold cursor-pointer"
                  style={{ backgroundColor: 'var(--ink)', color: 'var(--bg)' }}
                >
                  {tr('Continue shopping', 'Tiếp tục mua sắm')}
                </button>
              </div>
            </div>
          ) : step === 'checkout' ? (
            <form id="checkout-form" onSubmit={handleCheckoutSubmit} className="space-y-4">
              <label className="block">
                <span className="block text-xs font-medium mb-1" style={{ color: 'var(--muted)' }}>
                  {tr('Full name', 'Họ và tên')}
                </span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border text-sm bg-transparent"
                  style={{ borderColor: 'var(--line)' }}
                />
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="block">
                  <span className="block text-xs font-medium mb-1" style={{ color: 'var(--muted)' }}>
                    {tr('Phone / Zalo', 'Số điện thoại / Zalo')}
                  </span>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border text-sm bg-transparent"
                    style={{ borderColor: 'var(--line)' }}
                  />
                </label>
                <label className="block">
                  <span className="block text-xs font-medium mb-1" style={{ color: 'var(--muted)' }}>
                    Email
                  </span>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border text-sm bg-transparent"
                    style={{ borderColor: 'var(--line)' }}
                  />
                </label>
              </div>

              <label className="block">
                <span className="block text-xs font-medium mb-1" style={{ color: 'var(--muted)' }}>
                  {tr('City / Province', 'Tỉnh / Thành phố')}
                </span>
                <select
                  value={city}
                  onChange={(e) => setCity(e.target.value as 'hcmc' | 'hanoi' | 'other')}
                  className="w-full px-3.5 py-2.5 rounded-xl border text-sm cursor-pointer"
                  style={{ borderColor: 'var(--line)', backgroundColor: 'var(--surface)', color: 'var(--ink)' }}
                >
                  <option value="hcmc">{tr('Ho Chi Minh City (1–2 days)', 'TP. Hồ Chí Minh (1–2 ngày)')}</option>
                  <option value="hanoi">{tr('Hanoi (1–2 days)', 'Hà Nội (1–2 ngày)')}</option>
                  <option value="other">{tr('Other provinces (3–5 days)', 'Tỉnh / thành khác (3–5 ngày)')}</option>
                </select>
              </label>

              <label className="block">
                <span className="block text-xs font-medium mb-1" style={{ color: 'var(--muted)' }}>
                  {tr('Delivery address', 'Địa chỉ nhận hàng')}
                </span>
                <textarea
                  rows={2}
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border text-sm bg-transparent resize-none"
                  style={{ borderColor: 'var(--line)' }}
                />
              </label>

              <div className="pt-1">
                <span className="block text-xs font-medium mb-2" style={{ color: 'var(--muted)' }}>
                  {tr('Payment method', 'Phương thức thanh toán')}
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'cod', en: 'COD', vi: 'COD' },
                    { id: 'bank', en: 'Bank', vi: 'Chuyển khoản' },
                    { id: 'ewallet', en: 'E-wallet', vi: 'Ví điện tử' },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setPayment(opt.id as 'cod' | 'bank' | 'ewallet')}
                      className="py-2.5 px-2 rounded-xl border text-xs font-semibold cursor-pointer"
                      style={{
                        borderColor: payment === opt.id ? 'var(--ink)' : 'var(--line)',
                        backgroundColor: payment === opt.id ? 'var(--surface)' : 'transparent',
                      }}
                    >
                      {lang === 'vi' ? opt.vi : opt.en}
                    </button>
                  ))}
                </div>
              </div>

              <label className="flex items-start gap-2.5 pt-2 text-xs leading-relaxed cursor-pointer" style={{ color: 'var(--muted)' }}>
                <input
                  type="checkbox"
                  checked={marketingOptIn}
                  onChange={(e) => setMarketingOptIn(e.target.checked)}
                  className="mt-0.5 shrink-0 cursor-pointer accent-[#7D6355]"
                />
                <span>
                  {tr(
                    'Optional: Send me usage tips, loyalty updates, and restock alerts via email or Zalo. Unsubscribe anytime.',
                    'Tùy chọn: Gửi cho tôi mẹo sử dụng, thông tin tích điểm và thông báo hàng về qua email hoặc Zalo. Có thể hủy bất kỳ lúc nào.'
                  )}
                </span>
              </label>

              {formError && (
                <p className="text-xs font-semibold" style={{ color: '#B3261E' }}>
                  {formError}
                </p>
              )}
            </form>
          ) : items.length === 0 ? (
            <div className="py-16 text-center space-y-3">
              <p className="font-display font-semibold text-[20px]">
                {tr('Your bag is empty', 'Giỏ hàng đang trống')}
              </p>
              <p className="text-sm" style={{ color: 'var(--muted)' }}>
                {tr(
                  'Explore our 10 ml Rhode Peptide Lip Tint shades and Duo/Trio sets.',
                  'Khám phá các màu son Rhode Peptide Lip Tint 10 ml và bộ Duo / Trio.'
                )}
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="mt-3 px-6 py-2.5 rounded-full text-sm font-semibold cursor-pointer"
                style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-ink)' }}
              >
                {tr('Shop products', 'Xem sản phẩm')}
              </button>
            </div>
          ) : (
            <ul className="divide-y" style={{ borderColor: 'var(--line)' }}>
              {items.map((item) => (
                <li
                  key={item.key}
                  className="py-4 first:pt-0 flex gap-4"
                  style={{ borderColor: 'var(--line)' }}
                >
                  <div
                    className="w-20 h-20 rounded-2xl overflow-hidden border shrink-0"
                    style={{ borderColor: 'var(--line)', backgroundColor: '#EAE4DD' }}
                  >
                    <img
                      src={item.image}
                      alt={lang === 'vi' ? item.titleVi : item.title}
                      className="w-full h-full object-cover"
                      style={{ objectPosition: item.imagePosition }}
                    />
                  </div>

                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h3 className="font-display font-semibold text-[15.5px] leading-snug truncate">
                          {lang === 'vi' ? item.titleVi : item.title}
                        </h3>
                        <p className="text-xs mt-0.5 leading-snug" style={{ color: 'var(--muted)' }}>
                          {item.customShades?.length
                            ? item.customShades
                                .map((sh, i) => {
                                  const sc = item.customScents?.[i] || 'scented';
                                  const scLabel =
                                    sc === 'unscented'
                                      ? tr('Unscented', 'Không mùi')
                                      : tr('Scented', 'Có mùi');
                                  return `${sh} (${scLabel})`;
                                })
                                .join(' · ')
                            : `${item.shade} · ${
                                item.scent === 'unscented'
                                  ? tr('Unscented', 'Không mùi')
                                  : tr('Scented', 'Có mùi')
                              }`}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(item.key)}
                        aria-label={tr('Remove item', 'Xóa sản phẩm')}
                        className="p-1 opacity-60 hover:opacity-100 cursor-pointer shrink-0"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between gap-2 mt-3">
                      <div
                        className="inline-flex items-center rounded-full border"
                        style={{ borderColor: 'var(--line)' }}
                      >
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.key, -1)}
                          aria-label={tr('Decrease quantity', 'Giảm số lượng')}
                          className="w-7 h-7 inline-flex items-center justify-center cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-7 text-center text-xs font-semibold tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.key, 1)}
                          aria-label={tr('Increase quantity', 'Tăng số lượng')}
                          className="w-7 h-7 inline-flex items-center justify-center cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <div className="text-right tabular-nums leading-tight">
                        <span className="block font-display font-bold text-[15px]">
                          ${(item.price * item.quantity).toFixed(0)}
                        </span>
                        <span className="text-[11px]" style={{ color: 'var(--muted)' }}>
                          ~{formatVnd(item.price * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {step !== 'done' && items.length > 0 && (
          <div
            className="px-6 py-5 border-t space-y-3"
            style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--line)' }}
          >
            <div className="space-y-1.5 text-sm tabular-nums">
              <div className="flex justify-between">
                <span style={{ color: 'var(--muted)' }}>{tr('Subtotal', 'Tạm tính')}</span>
                <span className="font-semibold">${subtotal.toFixed(0)}</span>
              </div>
              <div className="flex justify-between">
                <span style={{ color: 'var(--muted)' }}>{tr('Shipping', 'Phí vận chuyển')}</span>
                <span className="font-semibold">
                  {shippingFee === 0 ? tr('Free', 'Miễn phí') : `$${shippingFee}`}
                </span>
              </div>
              <div
                className="flex justify-between items-baseline pt-2 border-t font-display font-bold text-[17px]"
                style={{ borderColor: 'var(--line)' }}
              >
                <span>{tr('Total', 'Tổng cộng')}</span>
                <div className="text-right leading-tight">
                  <span className="block">${total.toFixed(0)}</span>
                  <span className="text-[11.5px] font-normal" style={{ color: 'var(--muted)' }}>
                    ~{formatVnd(total)}
                  </span>
                </div>
              </div>
            </div>

            {step === 'bag' ? (
              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="w-full py-3.5 rounded-full text-[15px] font-bold cursor-pointer transition-all hover:brightness-110"
                style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-ink)' }}
              >
                {tr('Checkout', 'Tiến hành thanh toán')}
              </button>
            ) : (
              <div className="flex gap-2.5">
                <button
                  type="button"
                  onClick={() => setStep('bag')}
                  className="px-5 py-3 rounded-full text-sm font-semibold border cursor-pointer"
                  style={{ borderColor: 'var(--line)' }}
                >
                  {tr('Back', 'Quay lại')}
                </button>
                <button
                  type="submit"
                  form="checkout-form"
                  className="flex-1 py-3 rounded-full text-[15px] font-bold cursor-pointer transition-all hover:brightness-110"
                  style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-ink)' }}
                >
                  {tr(`Place order · $${total}`, `Đặt hàng · $${total}`)}
                </button>
              </div>
            )}
          </div>
        )}
      </aside>
    </div>
  );
}
