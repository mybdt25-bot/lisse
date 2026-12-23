import { useCallback, useEffect, useMemo, useState } from 'react';
import { AuthProvider, useAuth } from './components/AuthContext';
import { BusinessPlanSection } from './components/BusinessPlanSection';
import { CartProvider } from './components/CartContext';
import { CartDrawer } from './components/CartDrawer';
import { ErrorBoundary } from './components/ErrorBoundary';
import { HeroSection } from './components/HeroSection';
import { LanguageProvider, useLanguage } from './components/LanguageContext';
import { LaunchBriefModal } from './components/LaunchBriefModal';
import { LayerStudio } from './components/LayerStudio';
import { Navbar } from './components/Navbar';
import { ProductCatalog } from './components/ProductCatalog';
import { ProductDetailPage } from './components/ProductDetailPage';
import { ProductSections } from './components/ProductSections';
import { ReviewsSection } from './components/ReviewsSection';
import { WaitlistSection } from './components/WaitlistSection';
import {
  CATALOG_ITEMS,
  SHADES,
  type ShadeName,
} from './data/rhodeData';

const THEME_STORAGE_KEY = 'rhode_theme';
const PRODUCT_HASH_PREFIX = '#product/';

function parseProductIdFromHash(): string | null {
  if (typeof window === 'undefined') return null;
  const hash = window.location.hash;
  if (hash.startsWith(PRODUCT_HASH_PREFIX)) {
    const id = hash.slice(PRODUCT_HASH_PREFIX.length);
    if (CATALOG_ITEMS.some((it) => it.id === id)) return id;
  }
  return null;
}

function LaunchApp() {
  const { preferredShade, savePreferredShade, authError, clearAuthError } = useAuth();
  const { tr } = useLanguage();
  const [selectedShadeName, setSelectedShadeName] = useState<ShadeName>('Ribbon');
  const [activeProductId, setActiveProductId] = useState<string | null>(() =>
    parseProductIdFromHash()
  );
  const [briefOpen, setBriefOpen] = useState(false);

  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === 'dark') return true;
      if (saved === 'light') return false;
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    } catch {
      return false;
    }
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage failures
    }
  }, [isDark]);

  useEffect(() => {
    if (preferredShade) {
      setSelectedShadeName(preferredShade);
    }
  }, [preferredShade]);

  useEffect(() => {
    const handleHashChange = () => {
      setActiveProductId(parseProductIdFromHash());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const selectedShade = useMemo(
    () => SHADES.find((s) => s.name === selectedShadeName) || SHADES[0],
    [selectedShadeName]
  );

  const activeProduct = useMemo(
    () => CATALOG_ITEMS.find((it) => it.id === activeProductId) || null,
    [activeProductId]
  );

  const handleSelectShade = useCallback(
    (name: ShadeName) => {
      setSelectedShadeName(name);
      void savePreferredShade(name);
    },
    [savePreferredShade]
  );

  const handleOpenProduct = useCallback((productId: string) => {
    setActiveProductId(productId);
    window.location.hash = `${PRODUCT_HASH_PREFIX}${productId}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleNavigateHome = useCallback((targetHash?: string) => {
    const wasOnPdp = Boolean(parseProductIdFromHash());
    setActiveProductId(null);

    if (targetHash && targetHash !== '#top') {
      window.location.hash = targetHash;
      const scrollNow = () => {
        const el = document.querySelector(targetHash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      };
      if (wasOnPdp) {
        setTimeout(scrollNow, 60);
      } else {
        scrollNow();
      }
    } else {
      if (window.location.hash) {
        history.pushState(null, '', window.location.pathname + window.location.search);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  return (
    <div id="top" className="min-h-screen flex flex-col">
      <Navbar
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        onNavigateHome={handleNavigateHome}
      />

      {authError && (
        <div
          className="border-b px-6 py-2.5 text-center text-sm flex items-center justify-center gap-3"
          style={{ backgroundColor: 'var(--soft)', borderColor: 'var(--line)' }}
          role="alert"
        >
          <span>{authError}</span>
          <button
            type="button"
            onClick={clearAuthError}
            className="underline font-semibold cursor-pointer"
          >
            {tr('Dismiss', 'Đóng')}
          </button>
        </div>
      )}

      <main className="flex-1">
        {activeProduct ? (
          <ProductDetailPage
            product={activeProduct}
            onBack={() => handleNavigateHome('#catalog')}
            onOpenProduct={handleOpenProduct}
            onSelectShade={handleSelectShade}
          />
        ) : (
          <>
            <HeroSection
              selectedShade={selectedShade}
              onSelectShade={handleSelectShade}
            />
            <ProductCatalog
              selectedShade={selectedShade.name}
              onSelectShade={handleSelectShade}
              onOpenProduct={handleOpenProduct}
            />
            <ProductSections />
            <ReviewsSection selectedShade={selectedShade.name} />
            <BusinessPlanSection />
            <LayerStudio
              selectedShade={selectedShade}
              onSelectShade={handleSelectShade}
            />
            <WaitlistSection
              selectedShade={selectedShade.name}
              onSelectShade={handleSelectShade}
              preferredInterest="limited_drop"
              customSetNote={null}
            />
          </>
        )}
      </main>

      <footer
        className="py-12 border-t text-sm"
        style={{ borderColor: 'var(--line)', color: 'var(--muted)' }}
      >
        <div className="max-w-[1120px] mx-auto px-6 flex flex-wrap items-center justify-between gap-4">
          <p className="max-w-[66ch]">
            {tr(
              '© 2026 lisse · Independent online retailer in Vietnam offering authentic Rhode Peptide Lip Tint (10 ml). Not affiliated with the official Rhode store.',
              '© 2026 lisse · Nhà bán lẻ trực tuyến độc lập tại Việt Nam cung cấp Rhode Peptide Lip Tint 10 ml chính hãng. Không phải cửa hàng chính thức của Rhode.'
            )}
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => handleNavigateHome('#catalog')}
              className="font-semibold cursor-pointer hover:underline whitespace-nowrap"
              style={{ color: 'var(--ink)' }}
            >
              {tr('Shop all', 'Sản phẩm')}
            </button>
            <button
              type="button"
              onClick={() => setBriefOpen(true)}
              className="font-bold cursor-pointer hover:underline whitespace-nowrap"
              style={{ color: 'var(--accent)' }}
            >
              {tr('Company overview →', 'Tổng quan thương hiệu →')}
            </button>
          </div>
        </div>
      </footer>

      <CartDrawer />
      <LaunchBriefModal
        open={briefOpen}
        onClose={() => setBriefOpen(false)}
        onNavigate={handleNavigateHome}
      />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <LanguageProvider>
        <AuthProvider>
          <CartProvider>
            <LaunchApp />
          </CartProvider>
        </AuthProvider>
      </LanguageProvider>
    </ErrorBoundary>
  );
}
