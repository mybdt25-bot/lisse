import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Download,
  Eye,
  EyeOff,
  Save,
  Trash2,
} from 'lucide-react';
import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import {
  HEX_COLOR_REGEX,
  type LayerId,
  LIMITS,
  SHADES,
  type ShadeName,
  type ShadeOption,
} from '../data/rhodeData';
import { db } from '../lib/firebase';
import { handleFirestoreError, OperationType } from '../lib/firestoreError';
import { buildLayeredSvg, type SvgDesignState } from '../lib/svgBuilder';
import { useAuth } from './AuthContext';
import { useLanguage } from './LanguageContext';

interface SavedDesign extends SvgDesignState {
  id: string;
}

interface LayerStudioProps {
  selectedShade: ShadeOption;
  onSelectShade: (name: ShadeName) => void;
}

const LAYER_LABELS: Record<LayerId, { en: string; vi: string }> = {
  background: { en: 'Canvas & border', vi: 'Nền & khung viền' },
  glow: { en: 'Ambient shade glow', vi: 'Hiệu ứng ánh sáng nền' },
  tube: { en: 'Lip tint tube', vi: 'Tuýp son Lip Tint' },
  copy: { en: 'Headline & copy', vi: 'Tiêu đề & văn bản' },
};

const DEFAULT_ORDER: LayerId[] = ['background', 'glow', 'tube', 'copy'];

export function LayerStudio({ selectedShade, onSelectShade }: LayerStudioProps) {
  const { user, authReady, signingIn, signInWithGoogle } = useAuth();
  const { lang, tr } = useLanguage();

  const [designId, setDesignId] = useState<string | null>(null);
  const [title, setTitle] = useState('Ribbon Drop Card');
  const [headline, setHeadline] = useState('Peptide Lip Tint');
  const [subline, setSubline] = useState('Sheer colour, glossy finish, soft lips.');
  const [tagText, setTagText] = useState('10 ml · vegan · cruelty-free');
  const [accentColor, setAccentColor] = useState(selectedShade.color);
  const [backgroundColor, setBackgroundColor] = useState(selectedShade.bgSoft);
  const [textColor, setTextColor] = useState('#2E2622');
  const [layerOrder, setLayerOrder] = useState<LayerId[]>(DEFAULT_ORDER);
  const [showBackground, setShowBackground] = useState(true);
  const [showGlow, setShowGlow] = useState(true);
  const [showTube, setShowTube] = useState(true);
  const [showCopy, setShowCopy] = useState(true);

  const [savedDesigns, setSavedDesigns] = useState<SavedDesign[]>([]);
  const [loadingDesigns, setLoadingDesigns] = useState(false);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [loadedShadeOverride, setLoadedShadeOverride] = useState<ShadeName | null>(null);

  // Sync preset colors when user switches global shade (skip when loading a saved custom design)
  useEffect(() => {
    if (loadedShadeOverride === selectedShade.name) {
      setLoadedShadeOverride(null);
      return;
    }
    setAccentColor(selectedShade.color);
    setBackgroundColor(selectedShade.bgSoft);
    setTitle(`${selectedShade.name} Drop Card`.slice(0, LIMITS.titleMax));
  }, [selectedShade, loadedShadeOverride]);

  const loadSavedDesigns = useCallback(async (uid: string) => {
    setLoadingDesigns(true);
    const designsPath = `users/${uid}/designs`;
    try {
      const q = query(
        collection(db, designsPath),
        orderBy('updatedAt', 'desc'),
        limit(12)
      );
      const snap = await getDocs(q);
      const items: SavedDesign[] = snap.docs.map((d) => {
        const data = d.data();
        return {
          id: d.id,
          title: String(data.title || 'Untitled'),
          shade: (data.shade as ShadeName) || 'Ribbon',
          headline: String(data.headline || 'Peptide Lip Tint'),
          subline: String(data.subline || ''),
          tagText: String(data.tagText || ''),
          accentColor: String(data.accentColor || '#C4566B'),
          backgroundColor: String(data.backgroundColor || '#F6E6EA'),
          textColor: String(data.textColor || '#2E2622'),
          layerOrder: Array.isArray(data.layerOrder) && data.layerOrder.length === 4
            ? (data.layerOrder as LayerId[])
            : DEFAULT_ORDER,
          showBackground: Boolean(data.showBackground ?? true),
          showGlow: Boolean(data.showGlow ?? true),
          showTube: Boolean(data.showTube ?? true),
          showCopy: Boolean(data.showCopy ?? true),
        };
      });
      setSavedDesigns(items);
    } catch (err) {
      handleFirestoreError(err, OperationType.LIST, designsPath);
    } finally {
      setLoadingDesigns(false);
    }
  }, []);

  useEffect(() => {
    if (!authReady) return;
    if (!user || !user.emailVerified) {
      setSavedDesigns([]);
      return;
    }
    void loadSavedDesigns(user.uid);
  }, [authReady, user, loadSavedDesigns]);

  const currentDesign = useMemo<SvgDesignState>(
    () => ({
      title,
      shade: selectedShade.name,
      headline,
      subline,
      tagText,
      accentColor,
      backgroundColor,
      textColor,
      layerOrder,
      showBackground,
      showGlow,
      showTube,
      showCopy,
    }),
    [
      title,
      selectedShade.name,
      headline,
      subline,
      tagText,
      accentColor,
      backgroundColor,
      textColor,
      layerOrder,
      showBackground,
      showGlow,
      showTube,
      showCopy,
    ]
  );

  const sanitizedSvg = useMemo(
    () => buildLayeredSvg(currentDesign),
    [currentDesign]
  );

  const isLayerVisible = (id: LayerId): boolean => {
    if (id === 'background') return showBackground;
    if (id === 'glow') return showGlow;
    if (id === 'tube') return showTube;
    return showCopy;
  };

  const toggleLayer = (id: LayerId) => {
    if (id === 'background') setShowBackground((v) => !v);
    if (id === 'glow') setShowGlow((v) => !v);
    if (id === 'tube') setShowTube((v) => !v);
    if (id === 'copy') setShowCopy((v) => !v);
  };

  const moveLayer = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= layerOrder.length) return;
    setLayerOrder((prev) => {
      const next = [...prev];
      const [moved] = next.splice(index, 1);
      next.splice(target, 0, moved);
      return next;
    });
  };

  const handleExportSvg = () => {
    const blob = new Blob([sanitizedSvg], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    const safeFile = title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '') || 'rhode-lip-tint-card';
    link.href = url;
    link.download = `${safeFile}.svg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setFeedback('Exported SVG file.');
    setErrorMsg(null);
  };

  const handleSaveToAccount = async () => {
    setErrorMsg(null);
    setFeedback(null);

    if (!user) {
      await signInWithGoogle();
      return;
    }
    if (!user.emailVerified) {
      setErrorMsg('Please use a verified Google account to save designs.');
      return;
    }

    const cleanTitle = title.trim().slice(0, LIMITS.titleMax);
    const cleanHeadline = headline.trim().slice(0, LIMITS.headlineMax);
    const cleanSubline = subline.trim().slice(0, LIMITS.sublineMax);
    const cleanTag = tagText.trim().slice(0, LIMITS.tagTextMax);

    if (cleanTitle.length < LIMITS.titleMin) {
      setErrorMsg('Enter a title for your design.');
      return;
    }
    if (cleanHeadline.length < LIMITS.headlineMin) {
      setErrorMsg('Enter headline text for the card.');
      return;
    }
    if (
      !HEX_COLOR_REGEX.test(accentColor) ||
      !HEX_COLOR_REGEX.test(backgroundColor) ||
      !HEX_COLOR_REGEX.test(textColor)
    ) {
      setErrorMsg('Colors must be valid 6-digit hex codes (for example #C4566B).');
      return;
    }

    setSaving(true);
    const id = designId || `card_${Date.now()}`;
    const docPath = `users/${user.uid}/designs/${id}`;

    try {
      const payload = {
        ownerId: user.uid,
        title: cleanTitle,
        shade: selectedShade.name,
        headline: cleanHeadline,
        subline: cleanSubline,
        tagText: cleanTag,
        accentColor,
        backgroundColor,
        textColor,
        layerOrder,
        showBackground,
        showGlow,
        showTube,
        showCopy,
        updatedAt: serverTimestamp(),
      };

      if (designId) {
        const { ownerId: _ignoreOwner, ...updateFields } = payload;
        void _ignoreOwner;
        await updateDoc(doc(db, docPath), updateFields);
      } else {
        await setDoc(doc(db, docPath), {
          ...payload,
          createdAt: serverTimestamp(),
        });
        setDesignId(id);
      }

      setFeedback('Design saved to your account.');
      await loadSavedDesigns(user.uid);
    } catch (err) {
      handleFirestoreError(err, designId ? OperationType.UPDATE : OperationType.CREATE, docPath);
      setErrorMsg('Could not save your design. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const handleLoadDesign = (item: SavedDesign) => {
    setDesignId(item.id);
    setTitle(item.title);
    setHeadline(item.headline);
    setSubline(item.subline);
    setTagText(item.tagText);
    setAccentColor(item.accentColor);
    setBackgroundColor(item.backgroundColor);
    setTextColor(item.textColor);
    setLayerOrder(item.layerOrder);
    setShowBackground(item.showBackground);
    setShowGlow(item.showGlow);
    setShowTube(item.showTube);
    setShowCopy(item.showCopy);
    if (item.shade !== selectedShade.name) {
      setLoadedShadeOverride(item.shade);
      onSelectShade(item.shade);
    }
    setFeedback(`Loaded "${item.title}".`);
    setErrorMsg(null);
  };

  const handleDeleteDesign = async (id: string) => {
    if (!user) return;
    const docPath = `users/${user.uid}/designs/${id}`;
    try {
      await deleteDoc(doc(db, docPath));
      if (designId === id) setDesignId(null);
      setSavedDesigns((prev) => prev.filter((item) => item.id !== id));
      setFeedback('Design removed.');
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, docPath);
      setErrorMsg('Could not delete that design.');
    }
  };

  const handleResetNew = () => {
    setDesignId(null);
    setTitle(`${selectedShade.name} Drop Card`);
    setHeadline('Peptide Lip Tint');
    setSubline('Sheer colour, glossy finish, soft lips.');
    setTagText('10 ml · vegan · cruelty-free');
    setAccentColor(selectedShade.color);
    setBackgroundColor(selectedShade.bgSoft);
    setTextColor('#2E2622');
    setLayerOrder(DEFAULT_ORDER);
    setShowBackground(true);
    setShowGlow(true);
    setShowTube(true);
    setShowCopy(true);
    setFeedback(null);
    setErrorMsg(null);
  };

  return (
    <section
      id="studio"
      className="py-20 lg:py-24"
      style={{ backgroundColor: 'var(--surface)' }}
    >
      <div className="max-w-[1120px] mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <h2 className="font-display font-extrabold text-[clamp(30px,4.5vw,52px)] leading-[1.06]">
              {tr('Campaign layer studio.', 'Studio thiết kế lớp SVG.')}
            </h2>
            <p className="mt-3 max-w-[58ch] text-[16.5px]" style={{ color: 'var(--muted)' }}>
              {tr(
                'Toggle and reorder SVG layers, edit copy live, restyle colors, save drafts to your account, and export clean vector artwork.',
                'Bật/tắt và sắp xếp lại các lớp SVG, chỉnh sửa chữ trực tiếp, đổi màu sắc, lưu vào tài khoản và xuất file vector.'
              )}
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5 shrink-0">
            <button
              type="button"
              onClick={handleExportSvg}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold border cursor-pointer whitespace-nowrap transition-opacity hover:opacity-80"
              style={{ borderColor: 'var(--ink)', color: 'var(--ink)' }}
            >
              <Download className="w-4 h-4" />
              {tr('Export SVG', 'Xuất SVG')}
            </button>
            <button
              type="button"
              onClick={() => void handleSaveToAccount()}
              disabled={saving || signingIn}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold cursor-pointer whitespace-nowrap transition-all hover:brightness-110 disabled:opacity-60"
              style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-ink)' }}
            >
              <Save className="w-4 h-4" />
              {saving
                ? tr('Saving...', 'Đang lưu...')
                : user
                ? tr('Save design', 'Lưu thiết kế')
                : tr('Sign in to save', 'Đăng nhập để lưu')}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1.25fr_0.75fr] gap-8 items-start">
          {/* Live SVG Canvas */}
          <div className="space-y-4">
            <div
              className="rounded-3xl border overflow-hidden p-4 sm:p-6"
              style={{ backgroundColor: 'var(--bg)', borderColor: 'var(--line)' }}
            >
              <div
                className="w-full [&>svg]:w-full [&>svg]:h-auto [&>svg]:block rounded-2xl overflow-hidden"
                dangerouslySetInnerHTML={{ __html: sanitizedSvg }}
              />
            </div>

            {feedback && (
              <p className="text-sm font-medium" role="status" style={{ color: 'var(--accent)' }}>
                {feedback}
              </p>
            )}
            {errorMsg && (
              <p className="text-sm font-medium" role="alert" style={{ color: '#B3261E' }}>
                {errorMsg}
              </p>
            )}

            {/* Saved Designs Library */}
            {user && (
              <div
                className="rounded-2xl border p-5"
                style={{ backgroundColor: 'var(--bg)', borderColor: 'var(--line)' }}
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <h3 className="font-display font-semibold text-[18px]">
                    {tr('Saved designs', 'Thiết kế đã lưu')}
                  </h3>
                  <button
                    type="button"
                    onClick={handleResetNew}
                    className="text-xs font-semibold cursor-pointer hover:underline"
                    style={{ color: 'var(--accent)' }}
                  >
                    {tr('New blank card', 'Tạo mẫu mới')}
                  </button>
                </div>

                {loadingDesigns ? (
                  <p className="text-sm" style={{ color: 'var(--muted)' }}>
                    {tr('Loading saved designs...', 'Đang tải thiết kế...')}
                  </p>
                ) : savedDesigns.length === 0 ? (
                  <p className="text-sm" style={{ color: 'var(--muted)' }}>
                    {tr(
                      'No saved designs yet. Click Save design to store this layout.',
                      'Chưa có thiết kế đã lưu. Nhấn Lưu thiết kế để lưu lại bản này.'
                    )}
                  </p>
                ) : (
                  <ul className="divide-y" style={{ borderColor: 'var(--line)' }}>
                    {savedDesigns.map((item) => (
                      <li
                        key={item.id}
                        className="py-2.5 flex items-center justify-between gap-3"
                        style={{ borderColor: 'var(--line)' }}
                      >
                        <button
                          type="button"
                          onClick={() => handleLoadDesign(item)}
                          className="flex items-center gap-3 text-left min-w-0 cursor-pointer hover:opacity-80"
                        >
                          <span
                            className="w-4 h-4 rounded-full shrink-0"
                            style={{ backgroundColor: item.accentColor }}
                          />
                          <span className="text-sm font-medium truncate">
                            {item.title}
                          </span>
                          <span
                            className="text-xs hidden sm:inline shrink-0"
                            style={{ color: 'var(--muted)' }}
                          >
                            {item.shade}
                          </span>
                        </button>
                        <button
                          type="button"
                          aria-label={`Delete ${item.title}`}
                          onClick={() => void handleDeleteDesign(item.id)}
                          className="p-1.5 rounded-full cursor-pointer opacity-70 hover:opacity-100"
                          style={{ color: 'var(--ink)' }}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>

          {/* Inspector Panel */}
          <div
            className="rounded-3xl border p-6 space-y-6"
            style={{ backgroundColor: 'var(--bg)', borderColor: 'var(--line)' }}
          >
            {/* Copy Editor */}
            <div className="space-y-3">
              <h3 className="font-display font-semibold text-[18px]">
                {tr('Copy & shade', 'Nội dung & màu sắc')}
              </h3>
              <div>
                <label className="block text-xs font-medium mb-1" style={{ color: 'var(--muted)' }}>
                  {tr('Design name', 'Tên bản thiết kế')}
                </label>
                <input
                  type="text"
                  maxLength={LIMITS.titleMax}
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border text-sm bg-transparent"
                  style={{ borderColor: 'var(--line)', color: 'var(--ink)' }}
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1" style={{ color: 'var(--muted)' }}>
                  {tr('Headline', 'Tiêu đề chính')}
                </label>
                <input
                  type="text"
                  maxLength={LIMITS.headlineMax}
                  value={headline}
                  onChange={(e) => setHeadline(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border text-sm bg-transparent"
                  style={{ borderColor: 'var(--line)', color: 'var(--ink)' }}
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1" style={{ color: 'var(--muted)' }}>
                  {tr('Subline', 'Mô tả ngắn')}
                </label>
                <input
                  type="text"
                  maxLength={LIMITS.sublineMax}
                  value={subline}
                  onChange={(e) => setSubline(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border text-sm bg-transparent"
                  style={{ borderColor: 'var(--line)', color: 'var(--ink)' }}
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1" style={{ color: 'var(--muted)' }}>
                  {tr('Caption', 'Chú thích')}
                </label>
                <input
                  type="text"
                  maxLength={LIMITS.tagTextMax}
                  value={tagText}
                  onChange={(e) => setTagText(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border text-sm bg-transparent"
                  style={{ borderColor: 'var(--line)', color: 'var(--ink)' }}
                />
              </div>
            </div>

            {/* Color Controls */}
            <div className="space-y-3 pt-4 border-t" style={{ borderColor: 'var(--line)' }}>
              <h3 className="font-display font-semibold text-[18px]">
                {tr('Colors', 'Màu sắc')}
              </h3>
              <div className="flex items-center gap-2">
                {SHADES.map((shade) => (
                  <button
                    key={shade.name}
                    type="button"
                    aria-label={`Apply ${shade.name} preset`}
                    title={shade.name}
                    onClick={() => onSelectShade(shade.name)}
                    className="w-8 h-8 rounded-full cursor-pointer transition-transform hover:scale-105"
                    style={{
                      backgroundColor: shade.color,
                      boxShadow:
                        shade.name === selectedShade.name
                          ? '0 0 0 2px var(--ink)'
                          : '0 0 0 1px var(--line)',
                    }}
                  />
                ))}
              </div>
              <div className="grid grid-cols-3 gap-2.5">
                <label className="block">
                  <span className="block text-xs mb-1" style={{ color: 'var(--muted)' }}>
                    Tube
                  </span>
                  <input
                    type="color"
                    value={HEX_COLOR_REGEX.test(accentColor) ? accentColor : '#C4566B'}
                    onChange={(e) => setAccentColor(e.target.value)}
                    className="w-full h-9 rounded-lg cursor-pointer border-0 bg-transparent"
                  />
                </label>
                <label className="block">
                  <span className="block text-xs mb-1" style={{ color: 'var(--muted)' }}>
                    Canvas
                  </span>
                  <input
                    type="color"
                    value={HEX_COLOR_REGEX.test(backgroundColor) ? backgroundColor : '#F6E6EA'}
                    onChange={(e) => setBackgroundColor(e.target.value)}
                    className="w-full h-9 rounded-lg cursor-pointer border-0 bg-transparent"
                  />
                </label>
                <label className="block">
                  <span className="block text-xs mb-1" style={{ color: 'var(--muted)' }}>
                    Ink
                  </span>
                  <input
                    type="color"
                    value={HEX_COLOR_REGEX.test(textColor) ? textColor : '#2E2622'}
                    onChange={(e) => setTextColor(e.target.value)}
                    className="w-full h-9 rounded-lg cursor-pointer border-0 bg-transparent"
                  />
                </label>
              </div>
            </div>

            {/* Layer Order & Visibility */}
            <div className="space-y-2.5 pt-4 border-t" style={{ borderColor: 'var(--line)' }}>
              <h3 className="font-display font-semibold text-[18px]">
                {tr('Layers', 'Các lớp thiết kế')}
              </h3>
              <ul className="space-y-2">
                {layerOrder.map((id, idx) => {
                  const visible = isLayerVisible(id);
                  const label = LAYER_LABELS[id][lang];
                  return (
                    <li
                      key={id}
                      className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl border"
                      style={{
                        backgroundColor: 'var(--surface)',
                        borderColor: 'var(--line)',
                        opacity: visible ? 1 : 0.55,
                      }}
                    >
                      <button
                        type="button"
                        onClick={() => toggleLayer(id)}
                        className="flex items-center gap-2 text-sm font-medium cursor-pointer truncate"
                      >
                        {visible ? (
                          <Eye className="w-4 h-4 shrink-0" />
                        ) : (
                          <EyeOff className="w-4 h-4 shrink-0" />
                        )}
                        <span className="truncate">{label}</span>
                      </button>
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          aria-label={label}
                          disabled={idx === 0}
                          onClick={() => moveLayer(idx, -1)}
                          className="p-1 rounded cursor-pointer disabled:opacity-30"
                        >
                          <ArrowDown className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          aria-label={label}
                          disabled={idx === layerOrder.length - 1}
                          onClick={() => moveLayer(idx, 1)}
                          className="p-1 rounded cursor-pointer disabled:opacity-30"
                        >
                          <ArrowUp className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </li>
                  );
                })}
              </ul>
              <p className="text-xs pt-1" style={{ color: 'var(--muted)' }}>
                {tr(
                  'Top row renders behind lower rows. Reorder layers to adjust visual stacking.',
                  'Lớp trên nằm phía sau lớp dưới. Đổi thứ tự để điều chỉnh chồng lớp.'
                )}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
