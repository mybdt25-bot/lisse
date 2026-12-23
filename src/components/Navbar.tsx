import { useState } from 'react';
import { LogOut, Menu, Moon, ShoppingBag, Sun, X } from 'lucide-react';
import { useAuth } from './AuthContext';
import { useCart } from './CartContext';
import { useLanguage } from './LanguageContext';

interface NavbarProps {
  isDark: boolean;
  onToggleTheme: () => void;
  onNavigateHome?: (hash?: string) => void;
}

const NAV_LINKS = [
  { href: '#catalog', en: 'Shop', vi: 'Sản phẩm' },
  { href: '#shades', en: 'Shade guide', vi: 'Bảng màu' },
  { href: '#reviews', en: 'Reviews', vi: 'Đánh giá' },
  { href: '#plan', en: 'About', vi: 'Về chúng tôi' },
  { href: '#studio', en: 'Studio', vi: 'Studio' },
];

export function Navbar({ isDark, onToggleTheme, onNavigateHome }: NavbarProps) {
  const { user, signingIn, signInWithGoogle, logOut } = useAuth();
  const { totalItems, openCart } = useCart();
  const { lang, setLang, tr } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (onNavigateHome) {
      e.preventDefault();
      onNavigateHome(href);
    }
    setMenuOpen(false);
  };

  return (
    <header
      className="sticky top-0 z-30 border-b backdrop-blur-md"
      style={{
        backgroundColor: 'color-mix(in srgb, var(--bg) 90%, transparent)',
        borderColor: 'var(--line)',
      }}
    >
      <div className="max-w-[1120px] mx-auto px-6 h-16 flex items-center justify-between gap-8">
        <a
          href="#top"
          onClick={(e) => handleLinkClick(e, '#top')}
          className="font-display font-extrabold text-[26px] tracking-[-0.04em] whitespace-nowrap shrink-0"
          style={{ color: 'var(--ink)' }}
        >
          lisse
        </a>

        <nav className="hidden md:flex items-center gap-6 text-[15px] font-medium">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className="whitespace-nowrap shrink-0 transition-colors hover:text-[var(--accent)]"
              style={{ color: 'var(--ink)' }}
            >
              {lang === 'vi' ? link.vi : link.en}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <div
            className="inline-flex items-center p-0.5 rounded-full border shrink-0"
            style={{ borderColor: 'var(--line)', backgroundColor: 'var(--surface)' }}
            role="group"
            aria-label={tr('Select language', 'Chọn ngôn ngữ')}
          >
            <button
              type="button"
              onClick={() => setLang('vi')}
              aria-pressed={lang === 'vi'}
              className="px-2.5 py-1 rounded-full text-[12px] font-bold whitespace-nowrap cursor-pointer transition-colors"
              style={{
                backgroundColor: lang === 'vi' ? 'var(--ink)' : 'transparent',
                color: lang === 'vi' ? 'var(--bg)' : 'var(--muted)',
              }}
            >
              VI
            </button>
            <button
              type="button"
              onClick={() => setLang('en')}
              aria-pressed={lang === 'en'}
              className="px-2.5 py-1 rounded-full text-[12px] font-bold whitespace-nowrap cursor-pointer transition-colors"
              style={{
                backgroundColor: lang === 'en' ? 'var(--ink)' : 'transparent',
                color: lang === 'en' ? 'var(--bg)' : 'var(--muted)',
              }}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={openCart}
            aria-label={tr('Open shopping bag', 'Mở giỏ hàng')}
            className="relative h-9 px-3 rounded-full inline-flex items-center justify-center gap-1.5 border shrink-0 cursor-pointer transition-colors hover:opacity-80"
            style={{ borderColor: 'var(--line)', color: 'var(--ink)', backgroundColor: 'var(--surface)' }}
          >
            <ShoppingBag className="w-4 h-4 shrink-0" />
            {totalItems > 0 && (
              <span
                className="text-[11px] font-bold leading-none tabular-nums"
                style={{ color: 'var(--accent)' }}
              >
                {totalItems}
              </span>
            )}
          </button>

          {user ? (
            <button
              type="button"
              onClick={() => void logOut()}
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold border whitespace-nowrap shrink-0 cursor-pointer transition-opacity hover:opacity-80"
              style={{ borderColor: 'var(--line)', color: 'var(--ink)' }}
              title={user.email || tr('Sign out', 'Đăng xuất')}
            >
              <span className="max-w-[110px] truncate">
                {user.displayName?.split(' ')[0] || tr('Account', 'Tài khoản')}
              </span>
              <LogOut className="w-3.5 h-3.5 shrink-0" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => void signInWithGoogle()}
              disabled={signingIn}
              className="hidden sm:inline-flex items-center px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-all hover:brightness-110 disabled:opacity-60"
              style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-ink)' }}
            >
              {signingIn ? tr('Signing in...', 'Đang đăng nhập...') : tr('Sign in', 'Đăng nhập')}
            </button>
          )}

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              isDark
                ? tr('Switch to light mode', 'Chuyển sang giao diện sáng')
                : tr('Switch to dark mode', 'Chuyển sang giao diện tối')
            }
            className="w-9 h-9 rounded-full inline-flex items-center justify-center border shrink-0 cursor-pointer transition-colors hover:opacity-80"
            style={{ borderColor: 'var(--line)', color: 'var(--ink)' }}
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={tr('Toggle navigation menu', 'Mở menu điều hướng')}
            aria-expanded={menuOpen}
            className="md:hidden w-9 h-9 rounded-full inline-flex items-center justify-center border shrink-0 cursor-pointer"
            style={{ borderColor: 'var(--line)', color: 'var(--ink)' }}
          >
            {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div
          className="md:hidden border-t px-6 py-4"
          style={{ backgroundColor: 'var(--bg)', borderColor: 'var(--line)' }}
        >
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="block py-2.5 text-[16px] font-medium"
                  style={{ color: 'var(--ink)' }}
                >
                  {lang === 'vi' ? link.vi : link.en}
                </a>
              </li>
            ))}
          </ul>
          <div className="pt-3 mt-2 border-t" style={{ borderColor: 'var(--line)' }}>
            {user ? (
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  void logOut();
                }}
                className="w-full py-2.5 rounded-full text-sm font-semibold border cursor-pointer"
                style={{ borderColor: 'var(--line)', color: 'var(--ink)' }}
              >
                {tr('Sign out', 'Đăng xuất')} · {user.displayName?.split(' ')[0] || user.email}
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  void signInWithGoogle();
                }}
                className="w-full py-2.5 rounded-full text-sm font-semibold cursor-pointer"
                style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-ink)' }}
              >
                {tr('Sign in with Google', 'Đăng nhập bằng Google')}
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
