import { type FormEvent, useCallback, useEffect, useState } from 'react';
import { Trash2 } from 'lucide-react';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import {
  EMAIL_REGEX,
  LIMITS,
  SHADES,
  type ShadeName,
  type WaitlistInterest,
} from '../data/rhodeData';
import { db } from '../lib/firebase';
import { handleFirestoreError, OperationType } from '../lib/firestoreError';
import { useAuth } from './AuthContext';
import { useLanguage } from './LanguageContext';

interface WaitlistRecord {
  id: string;
  email: string;
  shade: ShadeName;
  interest: WaitlistInterest;
}

interface WaitlistSectionProps {
  selectedShade: ShadeName;
  onSelectShade: (shade: ShadeName) => void;
  preferredInterest?: WaitlistInterest;
  customSetNote?: string | null;
}

const LOCAL_DRAFT_KEY = 'rhode_waitlist_draft';

const INTEREST_OPTIONS: { value: WaitlistInterest; en: string; vi: string }[] = [
  { value: 'tint', en: 'Peptide Lip Tint 10 ml', vi: 'Son lẻ Peptide Lip Tint 10 ml' },
  { value: 'set', en: 'Duo / Trio / 4-Shade Set', vi: 'Bộ Duo / Trio / Bộ 4 màu' },
  { value: 'limited_drop', en: 'Scented & Unscented restocks', vi: 'Thông báo hàng về (Có / Không mùi)' },
];

export function WaitlistSection({
  selectedShade,
  onSelectShade,
  preferredInterest,
  customSetNote,
}: WaitlistSectionProps) {
  const { user, authReady, isAdmin, signingIn, signInWithGoogle } = useAuth();
  const { lang, tr } = useLanguage();

  const [email, setEmail] = useState('');
  const [interest, setInterest] = useState<WaitlistInterest>(
    preferredInterest || 'limited_drop'
  );
  const [consentChecked, setConsentChecked] = useState(false);
  const [savedEntry, setSavedEntry] = useState<WaitlistRecord | null>(null);
  const [guestSaved, setGuestSaved] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [adminEntries, setAdminEntries] = useState<WaitlistRecord[]>([]);
  const [showAdminPanel, setShowAdminPanel] = useState(false);
  const [loadingAdmin, setLoadingAdmin] = useState(false);

  useEffect(() => {
    if (preferredInterest) setInterest(preferredInterest);
  }, [preferredInterest]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(LOCAL_DRAFT_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as { email?: string; interest?: WaitlistInterest };
        if (parsed.email && EMAIL_REGEX.test(parsed.email)) {
          setEmail(parsed.email);
          setGuestSaved(parsed.email);
        }
        if (parsed.interest) setInterest(parsed.interest);
      }
    } catch {
      // Ignore invalid localStorage payload
    }
  }, []);

  useEffect(() => {
    if (!authReady) return;
    if (!user || !user.emailVerified) {
      setSavedEntry(null);
      return;
    }

    let cancelled = false;
    const path = `waitlist/${user.uid}`;
    async function loadMine() {
      try {
        const snap = await getDoc(doc(db, path));
        if (cancelled) return;
        if (snap.exists()) {
          const data = snap.data();
          const record: WaitlistRecord = {
            id: snap.id,
            email: String(data.email || ''),
            shade: (data.shade as ShadeName) || 'Ribbon',
            interest: (data.interest as WaitlistInterest) || 'limited_drop',
          };
          setSavedEntry(record);
          setEmail(record.email);
          setInterest(record.interest);
          onSelectShade(record.shade);
          setGuestSaved(null);
          localStorage.removeItem(LOCAL_DRAFT_KEY);
        } else if (user?.email) {
          setEmail((prev) => prev || user.email || '');
        }
      } catch (err) {
        handleFirestoreError(err, OperationType.GET, path);
      }
    }
    void loadMine();
    return () => {
      cancelled = true;
    };
  }, [authReady, user, onSelectShade]);

  const loadAdminEntries = useCallback(async () => {
    if (!isAdmin) return;
    setLoadingAdmin(true);
    try {
      const q = query(
        collection(db, 'waitlist'),
        orderBy('createdAt', 'desc'),
        limit(50)
      );
      const snap = await getDocs(q);
      setAdminEntries(
        snap.docs.map((d) => {
          const data = d.data();
          return {
            id: d.id,
            email: String(data.email || ''),
            shade: (data.shade as ShadeName) || 'Ribbon',
            interest: (data.interest as WaitlistInterest) || 'limited_drop',
          };
        })
      );
    } catch (err) {
      handleFirestoreError(err, OperationType.LIST, 'waitlist');
    } finally {
      setLoadingAdmin(false);
    }
  }, [isAdmin]);

  useEffect(() => {
    if (isAdmin && showAdminPanel) void loadAdminEntries();
  }, [isAdmin, showAdminPanel, loadAdminEntries]);

  const saveToFirestore = async (
    uid: string,
    cleanEmail: string,
    shade: ShadeName,
    chosenInterest: WaitlistInterest
  ) => {
    const path = `waitlist/${uid}`;
    if (savedEntry && savedEntry.id === uid) {
      await updateDoc(doc(db, path), {
        email: cleanEmail,
        shade,
        interest: chosenInterest,
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(doc(db, path), {
        email: cleanEmail,
        shade,
        interest: chosenInterest,
        ownerId: uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
    setSavedEntry({ id: uid, email: cleanEmail, shade, interest: chosenInterest });
    setGuestSaved(null);
    localStorage.removeItem(LOCAL_DRAFT_KEY);
    setStatusMessage(
      tr(
        'Subscribed. You’ll receive your welcome shade guide and monthly updates (unsubscribe anytime).',
        'Đăng ký thành công. Bạn sẽ nhận cẩm nang chọn màu và thông báo định kỳ hàng tháng (có thể hủy bất kỳ lúc nào).'
      )
    );
    if (isAdmin && showAdminPanel) await loadAdminEntries();
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setStatusMessage(null);

    const cleanEmail = email.trim().toLowerCase();
    if (
      cleanEmail.length < LIMITS.emailMin ||
      cleanEmail.length > LIMITS.emailMax ||
      !EMAIL_REGEX.test(cleanEmail)
    ) {
      setErrorMsg(
        tr('Please enter a valid email address.', 'Vui lòng nhập địa chỉ email hợp lệ.')
      );
      return;
    }

    if (!consentChecked) {
      setErrorMsg(
        tr(
          'Please tick the box to confirm your consent to receive updates.',
          'Vui lòng tích chọn đồng ý trước khi đăng ký nhận email thông báo.'
        )
      );
      return;
    }

    if (!user) {
      localStorage.setItem(
        LOCAL_DRAFT_KEY,
        JSON.stringify({ email: cleanEmail, shade: selectedShade, interest })
      );
      setGuestSaved(cleanEmail);
      setStatusMessage(
        tr(
          'Saved on this device. Sign in with Google below to save your subscription.',
          'Đã lưu trên thiết bị này. Đăng nhập Google bên dưới để hoàn tất lưu danh sách chờ.'
        )
      );
      return;
    }

    if (!user.emailVerified) {
      setErrorMsg(
        tr(
          'Please sign in with a verified Google account to join.',
          'Vui lòng dùng tài khoản Google đã xác minh.'
        )
      );
      return;
    }

    setSubmitting(true);
    const path = `waitlist/${user.uid}`;
    try {
      await saveToFirestore(user.uid, cleanEmail, selectedShade, interest);
    } catch (err) {
      handleFirestoreError(
        err,
        savedEntry ? OperationType.UPDATE : OperationType.CREATE,
        path
      );
      setErrorMsg(
        tr('Could not save your waitlist entry.', 'Không thể lưu thông tin lúc này.')
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleSignInAndSync = async () => {
    const signedInUser = await signInWithGoogle();
    if (!signedInUser || !signedInUser.emailVerified) return;
    const candidate = (guestSaved || email || signedInUser.email || '').trim().toLowerCase();
    if (!EMAIL_REGEX.test(candidate)) return;

    setSubmitting(true);
    try {
      await saveToFirestore(signedInUser.uid, candidate, selectedShade, interest);
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, `waitlist/${signedInUser.uid}`);
      setErrorMsg(
        tr('Signed in, but could not sync your entry.', 'Đã đăng nhập nhưng chưa thể đồng bộ.')
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleLeaveWaitlist = async () => {
    if (!user || !savedEntry) return;
    try {
      await deleteDoc(doc(db, `waitlist/${user.uid}`));
      setSavedEntry(null);
      setConsentChecked(false);
      setStatusMessage(tr('You have unsubscribed and your entry was deleted.', 'Bạn đã hủy đăng ký và dữ liệu đã được xóa.'));
      if (isAdmin && showAdminPanel) await loadAdminEntries();
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `waitlist/${user.uid}`);
      setErrorMsg(tr('Could not remove your entry right now.', 'Chưa thể hủy đăng ký.'));
    }
  };

  const handleAdminDelete = async (entryId: string) => {
    try {
      await deleteDoc(doc(db, `waitlist/${entryId}`));
      setAdminEntries((prev) => prev.filter((item) => item.id !== entryId));
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `waitlist/${entryId}`);
    }
  };

  return (
    <section id="join" className="pb-20 pt-4">
      <div className="max-w-[1120px] mx-auto px-6 space-y-6">
        <div
          className="rounded-[36px] px-6 py-14 sm:px-12 sm:py-16 text-center"
          style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-ink)' }}
        >
          <h2 className="font-display font-extrabold text-[clamp(28px,4.2vw,46px)] leading-[1.06]">
            {tr(
              'Get the shade guide & restock alerts.',
              'Nhận bảng màu & thông báo hàng về.'
            )}
          </h2>
          <p className="mt-4 max-w-[52ch] mx-auto opacity-95 text-[16.5px]">
            {tr(
              'Receive a welcome shade guide, loyalty points access, and monthly updates on Scented and Unscented restocks across all four core shades.',
              'Nhận cẩm nang chọn màu chào mừng, quyền tích điểm thành viên và bản tin hàng tháng khi restock hai dòng Có mùi & Không mùi của 4 màu chủ lực.'
            )}
          </p>
          {customSetNote && (
            <p className="mt-2 text-sm font-semibold opacity-95">{customSetNote}</p>
          )}

          <form
            onSubmit={handleSubmit}
            className="mt-8 max-w-[780px] mx-auto flex flex-col gap-3.5"
            noValidate
          >
            <div className="flex flex-wrap justify-center gap-2.5">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={tr('Your email', 'Email của bạn')}
                aria-label={tr('Email address', 'Địa chỉ email')}
                maxLength={LIMITS.emailMax}
                required
                className="flex-1 min-w-[240px] max-w-[340px] px-5 py-3.5 rounded-full text-[15.5px] border-0"
                style={{ backgroundColor: 'var(--bg)', color: 'var(--ink)' }}
              />
              <select
                value={selectedShade}
                onChange={(e) => onSelectShade(e.target.value as ShadeName)}
                aria-label={tr('Preferred shade', 'Màu son yêu thích')}
                className="px-5 py-3.5 rounded-full text-[15px] font-medium border-0 cursor-pointer"
                style={{ backgroundColor: 'var(--bg)', color: 'var(--ink)' }}
              >
                {SHADES.map((shade) => (
                  <option key={shade.name} value={shade.name}>
                    {shade.name}
                  </option>
                ))}
              </select>
              <select
                value={interest}
                onChange={(e) => setInterest(e.target.value as WaitlistInterest)}
                aria-label={tr('What interests you', 'Sản phẩm quan tâm')}
                className="px-5 py-3.5 rounded-full text-[15px] font-medium border-0 cursor-pointer"
                style={{ backgroundColor: 'var(--bg)', color: 'var(--ink)' }}
              >
                {INTEREST_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {lang === 'vi' ? opt.vi : opt.en}
                  </option>
                ))}
              </select>
            </div>

            {/* Active unticked marketing opt-in checkbox (Article 28, Law No. 91/2025/QH15) */}
            <label className="flex items-start justify-center gap-2.5 max-w-[600px] mx-auto text-left text-[12.5px] leading-relaxed cursor-pointer opacity-95">
              <input
                type="checkbox"
                checked={consentChecked}
                onChange={(e) => setConsentChecked(e.target.checked)}
                className="mt-0.5 w-4 h-4 shrink-0 cursor-pointer"
              />
              <span>
                {tr(
                  'I agree to receive monthly shade guides, restock alerts, and loyalty updates by email. You may unsubscribe or request data deletion anytime.',
                  'Tôi đồng ý nhận email cẩm nang chọn màu, thông báo hàng về và ưu đãi thành viên định kỳ hàng tháng. Bạn có thể hủy đăng ký hoặc yêu cầu xóa dữ liệu bất kỳ lúc nào.'
                )}
              </span>
            </label>

            <div className="flex flex-wrap items-center justify-center gap-3 mt-1">
              <button
                type="submit"
                disabled={submitting}
                className="px-8 py-3.5 rounded-full text-[15.5px] font-bold cursor-pointer transition-opacity hover:opacity-90 disabled:opacity-60"
                style={{ backgroundColor: 'var(--ink)', color: 'var(--bg)' }}
              >
                {submitting
                  ? tr('Saving...', 'Đang lưu...')
                  : savedEntry
                  ? tr('Update preferences', 'Cập nhật lựa chọn')
                  : tr('Subscribe for early access', 'Đăng ký nhận tin')}
              </button>

              {savedEntry && (
                <button
                  type="button"
                  onClick={() => void handleLeaveWaitlist()}
                  className="px-5 py-3 rounded-full text-sm font-semibold underline cursor-pointer opacity-90 hover:opacity-100"
                >
                  {tr('Unsubscribe & delete', 'Hủy đăng ký & xóa')}
                </button>
              )}
            </div>
          </form>

          {errorMsg && (
            <p className="mt-4 text-sm font-bold" role="alert">
              {errorMsg}
            </p>
          )}
          {statusMessage && (
            <p className="mt-4 text-[15px] font-bold" role="status">
              {statusMessage}
            </p>
          )}

          {!user && guestSaved && (
            <div className="mt-4">
              <button
                type="button"
                onClick={() => void handleSignInAndSync()}
                disabled={signingIn || submitting}
                className="px-6 py-2.5 rounded-full text-sm font-semibold border cursor-pointer transition-opacity hover:opacity-85"
                style={{ borderColor: 'var(--accent-ink)', color: 'var(--accent-ink)' }}
              >
                {signingIn
                  ? tr('Signing in...', 'Đang đăng nhập...')
                  : tr('Sign in with Google to save', 'Đăng nhập Google để lưu')}
              </button>
            </div>
          )}

          {savedEntry && !statusMessage && (
            <p className="mt-4 text-sm opacity-90">
              {tr('Saved for', 'Đã lưu cho')} {savedEntry.email} · {tr('Shade:', 'Màu:')}{' '}
              {savedEntry.shade}
            </p>
          )}
        </div>

        {isAdmin && (
          <div
            className="rounded-3xl border p-6"
            style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--line)' }}
          >
            <div className="flex items-center justify-between gap-4">
              <div>
                <h3 className="font-display font-semibold text-[20px]">
                  {tr('Subscriber list', 'Danh sách đăng ký')}
                </h3>
                <p className="text-sm" style={{ color: 'var(--muted)' }}>
                  {tr(
                    'Visible only to verified store administrators.',
                    'Chỉ hiển thị cho quản trị viên đã xác minh.'
                  )}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowAdminPanel((prev) => !prev)}
                className="px-5 py-2 rounded-full text-sm font-semibold border cursor-pointer whitespace-nowrap"
                style={{ borderColor: 'var(--ink)', color: 'var(--ink)' }}
              >
                {showAdminPanel
                  ? tr('Hide list', 'Ẩn danh sách')
                  : tr('View subscribers', 'Xem danh sách')}
              </button>
            </div>

            {showAdminPanel && (
              <div className="mt-5 overflow-x-auto">
                {loadingAdmin ? (
                  <p className="text-sm" style={{ color: 'var(--muted)' }}>
                    {tr('Loading signups...', 'Đang tải...')}
                  </p>
                ) : adminEntries.length === 0 ? (
                  <p className="text-sm" style={{ color: 'var(--muted)' }}>
                    {tr('No subscribers yet.', 'Chưa có người đăng ký nào.')}
                  </p>
                ) : (
                  <table className="w-full text-left text-sm min-w-[520px] border-collapse">
                    <thead>
                      <tr className="border-b" style={{ borderColor: 'var(--line)' }}>
                        <th className="py-2.5 pr-4 font-semibold">Email</th>
                        <th className="py-2.5 pr-4 font-semibold">{tr('Shade', 'Màu')}</th>
                        <th className="py-2.5 pr-4 font-semibold">{tr('Interest', 'Quan tâm')}</th>
                        <th className="py-2.5 text-right font-semibold">{tr('Action', 'Xóa')}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y" style={{ borderColor: 'var(--line)' }}>
                      {adminEntries.map((row) => (
                        <tr key={row.id} style={{ borderColor: 'var(--line)' }}>
                          <td className="py-2.5 pr-4">{row.email}</td>
                          <td className="py-2.5 pr-4" style={{ color: 'var(--muted)' }}>
                            {row.shade}
                          </td>
                          <td className="py-2.5 pr-4" style={{ color: 'var(--muted)' }}>
                            {(() => {
                              const found = INTEREST_OPTIONS.find((i) => i.value === row.interest);
                              return found ? (lang === 'vi' ? found.vi : found.en) : row.interest;
                            })()}
                          </td>
                          <td className="py-2.5 text-right">
                            <button
                              type="button"
                              aria-label={`Delete ${row.email}`}
                              onClick={() => void handleAdminDelete(row.id)}
                              className="p-1.5 rounded-full cursor-pointer opacity-70 hover:opacity-100"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
