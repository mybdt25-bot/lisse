import { type FormEvent, useCallback, useEffect, useMemo, useState } from 'react';
import { Star, Trash2 } from 'lucide-react';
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
  type Timestamp,
} from 'firebase/firestore';
import {
  LIMITS,
  type ProductType,
  SHADES,
  type ShadeName,
  VALID_PRODUCT_TYPES,
  VALID_SHADES,
} from '../data/rhodeData';
import { db } from '../lib/firebase';
import { handleFirestoreError, OperationType } from '../lib/firestoreError';
import { useAuth } from './AuthContext';
import { useLanguage } from './LanguageContext';

interface ReviewItem {
  id: string;
  ownerId: string;
  authorName: string;
  shade: ShadeName;
  productType: ProductType;
  rating: number;
  title: string;
  comment: string;
  createdAt?: Date;
}

interface ReviewsSectionProps {
  selectedShade: ShadeName;
}

const PRODUCT_LABEL_BI: Record<ProductType, { en: string; vi: string }> = {
  single_tint: { en: 'Single Lip Tint', vi: 'Son lẻ 10 ml' },
  tint_set: { en: 'Duo / Trio / Set', vi: 'Bộ Duo / Trio / Bộ 4 màu' },
  lip_treatment: { en: 'Lip Care Pairing', vi: 'Kết hợp dưỡng môi' },
};

function StarRow({ rating, size = 16 }: { rating: number; size?: number }) {
  return (
    <span className="inline-flex items-center gap-0.5" aria-label={`${rating} / 5`}>
      {[1, 2, 3, 4, 5].map((value) => (
        <Star
          key={value}
          width={size}
          height={size}
          fill={value <= rating ? 'currentColor' : 'none'}
          strokeWidth={1.75}
          style={{ color: value <= rating ? 'var(--accent)' : 'var(--line)' }}
        />
      ))}
    </span>
  );
}

export function ReviewsSection({ selectedShade }: ReviewsSectionProps) {
  const { user, isAdmin, signingIn, signInWithGoogle } = useAuth();
  const { lang, tr } = useLanguage();

  const [reviews, setReviews] = useState<ReviewItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [filterShade, setFilterShade] = useState<'All' | ShadeName>('All');

  const [authorName, setAuthorName] = useState('');
  const [shade, setShade] = useState<ShadeName>(selectedShade);
  const [productType, setProductType] = useState<ProductType>('tint_set');
  const [rating, setRating] = useState<number>(5);
  const [title, setTitle] = useState('');
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    setShade(selectedShade);
  }, [selectedShade]);

  useEffect(() => {
    if (user?.displayName && !authorName) {
      setAuthorName(user.displayName.slice(0, LIMITS.authorNameMax));
    }
  }, [user, authorName]);

  const loadReviews = useCallback(async () => {
    setLoading(true);
    setLoadError(null);
    try {
      const q = query(
        collection(db, 'reviews'),
        orderBy('createdAt', 'desc'),
        limit(30)
      );
      const snap = await getDocs(q);
      const parsed: ReviewItem[] = snap.docs.map((d) => {
        const data = d.data();
        const ts = data.createdAt as Timestamp | undefined;
        return {
          id: d.id,
          ownerId: String(data.ownerId || ''),
          authorName: String(data.authorName || 'Customer'),
          shade: VALID_SHADES.includes(data.shade as ShadeName)
            ? (data.shade as ShadeName)
            : 'Ribbon',
          productType: VALID_PRODUCT_TYPES.includes(data.productType as ProductType)
            ? (data.productType as ProductType)
            : 'single_tint',
          rating: Number(data.rating || 5),
          title: String(data.title || ''),
          comment: String(data.comment || ''),
          createdAt: ts && typeof ts.toDate === 'function' ? ts.toDate() : undefined,
        };
      });
      setReviews(parsed);
    } catch (err) {
      console.error('Could not load reviews:', err);
      setLoadError(
        tr(
          'Reviews are temporarily unavailable. Please try again shortly.',
          'Chưa thể tải đánh giá lúc này. Vui lòng thử lại sau ít phút.'
        )
      );
    } finally {
      setLoading(false);
    }
  }, [tr]);

  useEffect(() => {
    void loadReviews();
  }, [loadReviews]);

  const filteredReviews = useMemo(() => {
    if (filterShade === 'All') return reviews;
    return reviews.filter((r) => r.shade === filterShade);
  }, [reviews, filterShade]);

  const stats = useMemo(() => {
    const count = reviews.length;
    if (count === 0) {
      return {
        count: 0,
        average: 0,
        distribution: [5, 4, 3, 2, 1].map((s) => ({ star: s, count: 0, pct: 0 })),
      };
    }
    const sum = reviews.reduce((acc, item) => acc + item.rating, 0);
    const distribution = [5, 4, 3, 2, 1].map((star) => {
      const c = reviews.filter((item) => item.rating === star).length;
      return { star, count: c, pct: Math.round((c / count) * 100) };
    });
    return {
      count,
      average: Number((sum / count).toFixed(1)),
      distribution,
    };
  }, [reviews]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setFeedback(null);

    if (!user) {
      await signInWithGoogle();
      return;
    }
    if (!user.emailVerified) {
      setErrorMsg(
        tr(
          'Please sign in with a verified Google account to publish a review.',
          'Vui lòng đăng nhập bằng tài khoản Google đã xác minh để gửi đánh giá.'
        )
      );
      return;
    }

    const cleanName = authorName.trim().slice(0, LIMITS.authorNameMax);
    const cleanTitle = title.trim().slice(0, LIMITS.reviewTitleMax);
    const cleanComment = comment.trim().slice(0, LIMITS.reviewCommentMax);

    if (cleanName.length < LIMITS.authorNameMin) {
      setErrorMsg(tr('Please enter your name.', 'Vui lòng nhập tên hiển thị.'));
      return;
    }
    if (cleanTitle.length < LIMITS.reviewTitleMin) {
      setErrorMsg(
        tr('Please add a short headline for your review.', 'Vui lòng nhập tiêu đề đánh giá.')
      );
      return;
    }
    if (cleanComment.length < LIMITS.reviewCommentMin) {
      setErrorMsg(
        tr(
          'Please share a few words about the texture, shade, or finish.',
          'Vui lòng chia sẻ cảm nhận về chất son, màu sắc hoặc độ bóng.'
        )
      );
      return;
    }

    setSubmitting(true);
    const reviewId = `rev_${Date.now()}_${user.uid.slice(0, 6)}`;
    const path = `reviews/${reviewId}`;

    try {
      await setDoc(doc(db, path), {
        ownerId: user.uid,
        authorName: cleanName,
        shade,
        productType,
        rating: Math.min(5, Math.max(1, Math.round(rating))),
        title: cleanTitle,
        comment: cleanComment,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      setTitle('');
      setComment('');
      setRating(5);
      setFeedback(
        tr('Thanks — your review is now live.', 'Cảm ơn bạn — đánh giá đã được đăng.')
      );
      await loadReviews();
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, path);
      setErrorMsg(
        tr('Could not publish your review right now.', 'Chưa thể đăng đánh giá lúc này.')
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (review: ReviewItem) => {
    const path = `reviews/${review.id}`;
    try {
      await deleteDoc(doc(db, path));
      setReviews((prev) => prev.filter((r) => r.id !== review.id));
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, path);
      setErrorMsg(tr('Could not delete that review.', 'Không thể xóa đánh giá này.'));
    }
  };

  return (
    <section
      id="reviews"
      className="py-20 lg:py-24 border-t"
      style={{ borderColor: 'var(--line)' }}
    >
      <div className="max-w-[1120px] mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <h2 className="font-display font-extrabold text-[clamp(30px,4.5vw,52px)] leading-[1.06]">
              {tr('Customer reviews.', 'Đánh giá sản phẩm.')}
            </h2>
            <p className="mt-3 max-w-[54ch] text-[17px]" style={{ color: 'var(--muted)' }}>
              {tr(
                'Share honest feedback on texture, scent, hydration, and your favourite tint shade.',
                'Chia sẻ cảm nhận thực tế về chất son, hương thơm, độ dưỡng và màu sắc yêu thích.'
              )}
            </p>
          </div>

          <div
            className="inline-flex flex-wrap items-center gap-1 p-1 rounded-2xl border self-start md:self-auto"
            style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--line)' }}
            role="group"
            aria-label={tr('Filter reviews by shade', 'Lọc đánh giá theo màu son')}
          >
            {(['All', ...SHADES.map((s) => s.name)] as const).map((name) => {
              const active = filterShade === name;
              return (
                <button
                  key={name}
                  type="button"
                  onClick={() => setFilterShade(name)}
                  className="px-3 py-1.5 rounded-xl text-[13px] font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                  style={{
                    backgroundColor: active ? 'var(--bg)' : 'transparent',
                    color: active ? 'var(--ink)' : 'var(--muted)',
                  }}
                >
                  {name === 'All' ? tr('All', 'Tất cả') : name}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-8 items-start">
          <div className="space-y-6">
            <div
              className="rounded-3xl border p-6"
              style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--line)' }}
            >
              <div
                className="flex items-end justify-between gap-4 pb-5 border-b"
                style={{ borderColor: 'var(--line)' }}
              >
                <div>
                  <span className="block font-display font-extrabold text-[44px] leading-none tabular-nums">
                    {stats.count > 0 ? stats.average.toFixed(1) : '—'}
                  </span>
                  <div className="mt-2">
                    <StarRow rating={Math.round(stats.average)} size={18} />
                  </div>
                </div>
                <p className="text-sm tabular-nums" style={{ color: 'var(--muted)' }}>
                  {stats.count}{' '}
                  {tr(
                    stats.count === 1 ? 'verified review' : 'verified reviews',
                    'đánh giá'
                  )}
                </p>
              </div>

              <div className="mt-4 space-y-2">
                {stats.distribution.map((row) => (
                  <div
                    key={row.star}
                    className="grid grid-cols-[52px_1fr_32px] items-center gap-3 text-xs tabular-nums"
                  >
                    <span className="font-medium" style={{ color: 'var(--muted)' }}>
                      {row.star} {tr('star', 'sao')}
                    </span>
                    <div
                      className="h-2 rounded-full overflow-hidden"
                      style={{ backgroundColor: 'var(--soft)' }}
                    >
                      <div
                        className="h-full rounded-full transition-all duration-300"
                        style={{
                          width: `${row.pct}%`,
                          backgroundColor: 'var(--accent)',
                        }}
                      />
                    </div>
                    <span className="text-right" style={{ color: 'var(--muted)' }}>
                      {row.count}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <form
              onSubmit={handleSubmit}
              className="rounded-3xl border p-6 space-y-4"
              style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--line)' }}
              noValidate
            >
              <h3 className="font-display font-semibold text-[21px]">
                {tr('Write a review', 'Viết đánh giá')}
              </h3>

              <div>
                <span className="block text-xs font-medium mb-1.5" style={{ color: 'var(--muted)' }}>
                  {tr('Your rating', 'Chấm điểm')}
                </span>
                <div className="flex items-center gap-1.5" role="group" aria-label={tr('Select rating', 'Chọn số sao')}>
                  {[1, 2, 3, 4, 5].map((value) => (
                    <button
                      key={value}
                      type="button"
                      onClick={() => setRating(value)}
                      aria-label={`${value} stars`}
                      aria-pressed={rating === value}
                      className="p-1 cursor-pointer transition-transform hover:scale-110"
                    >
                      <Star
                        className="w-6 h-6"
                        fill={value <= rating ? 'currentColor' : 'none'}
                        style={{ color: value <= rating ? 'var(--accent)' : 'var(--line)' }}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="block">
                  <span className="block text-xs font-medium mb-1" style={{ color: 'var(--muted)' }}>
                    {tr('Display name', 'Tên hiển thị')}
                  </span>
                  <input
                    type="text"
                    maxLength={LIMITS.authorNameMax}
                    value={authorName}
                    onChange={(e) => setAuthorName(e.target.value)}
                    placeholder={tr('Your name', 'Tên của bạn')}
                    className="w-full px-3.5 py-2.5 rounded-xl border text-sm bg-transparent"
                    style={{ borderColor: 'var(--line)', color: 'var(--ink)' }}
                  />
                </label>

                <label className="block">
                  <span className="block text-xs font-medium mb-1" style={{ color: 'var(--muted)' }}>
                    {tr('Shade', 'Màu son')}
                  </span>
                  <select
                    value={shade}
                    onChange={(e) => setShade(e.target.value as ShadeName)}
                    className="w-full px-3.5 py-2.5 rounded-xl border text-sm bg-transparent cursor-pointer"
                    style={{ borderColor: 'var(--line)', color: 'var(--ink)' }}
                  >
                    {SHADES.map((s) => (
                      <option key={s.name} value={s.name}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <label className="block">
                <span className="block text-xs font-medium mb-1" style={{ color: 'var(--muted)' }}>
                  {tr('Product', 'Dòng sản phẩm')}
                </span>
                <select
                  value={productType}
                  onChange={(e) => setProductType(e.target.value as ProductType)}
                  className="w-full px-3.5 py-2.5 rounded-xl border text-sm bg-transparent cursor-pointer"
                  style={{ borderColor: 'var(--line)', color: 'var(--ink)' }}
                >
                  {VALID_PRODUCT_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {PRODUCT_LABEL_BI[type][lang]}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className="block text-xs font-medium mb-1" style={{ color: 'var(--muted)' }}>
                  {tr('Review title', 'Tiêu đề')}
                </span>
                <input
                  type="text"
                  maxLength={LIMITS.reviewTitleMax}
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder={tr('Glossy without feeling sticky', 'Bóng đẹp và không bết dính')}
                  className="w-full px-3.5 py-2.5 rounded-xl border text-sm bg-transparent"
                  style={{ borderColor: 'var(--line)', color: 'var(--ink)' }}
                />
              </label>

              <label className="block">
                <span className="block text-xs font-medium mb-1" style={{ color: 'var(--muted)' }}>
                  {tr('Your thoughts', 'Cảm nhận của bạn')}
                </span>
                <textarea
                  rows={3}
                  maxLength={LIMITS.reviewCommentMax}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder={tr(
                    'How does the colour look, feel, and wear throughout the day?',
                    'Màu lên môi, độ ẩm và cảm giác khi dùng cả ngày thế nào?'
                  )}
                  className="w-full px-3.5 py-2.5 rounded-xl border text-sm bg-transparent resize-none"
                  style={{ borderColor: 'var(--line)', color: 'var(--ink)' }}
                />
              </label>

              <button
                type="submit"
                disabled={submitting || signingIn}
                className="w-full py-3 rounded-full text-sm font-bold cursor-pointer transition-all hover:brightness-110 disabled:opacity-60"
                style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-ink)' }}
              >
                {submitting
                  ? tr('Publishing...', 'Đang đăng...')
                  : user
                  ? tr('Post review', 'Gửi đánh giá')
                  : tr('Sign in with Google to review', 'Đăng nhập Google để đánh giá')}
              </button>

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
            </form>
          </div>

          <div className="space-y-4">
            {loading ? (
              <div
                className="rounded-3xl border p-10 text-center text-sm"
                style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--line)', color: 'var(--muted)' }}
              >
                {tr('Loading customer reviews...', 'Đang tải đánh giá...')}
              </div>
            ) : loadError ? (
              <div
                className="rounded-3xl border p-10 text-center space-y-3"
                style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--line)' }}
              >
                <p className="text-sm font-medium" style={{ color: '#B3261E' }}>
                  {loadError}
                </p>
                <button
                  type="button"
                  onClick={() => void loadReviews()}
                  className="px-5 py-2 rounded-full text-sm font-semibold border cursor-pointer"
                  style={{ borderColor: 'var(--ink)', color: 'var(--ink)' }}
                >
                  {tr('Retry', 'Thử lại')}
                </button>
              </div>
            ) : filteredReviews.length === 0 ? (
              <div
                className="rounded-3xl border p-10 text-center"
                style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--line)' }}
              >
                <h3 className="font-display font-semibold text-[21px]">
                  {filterShade === 'All'
                    ? tr('Be the first to share a review', 'Hãy là người đầu tiên đánh giá')
                    : tr(
                        `No reviews for ${filterShade} yet`,
                        `Chưa có đánh giá cho màu ${filterShade}`
                      )}
                </h3>
                <p className="mt-2 text-[15px] max-w-[40ch] mx-auto" style={{ color: 'var(--muted)' }}>
                  {tr(
                    'Post your experience with the Peptide Lip Tint formula, shine, or shade match using the form on the left.',
                    'Chia sẻ trải nghiệm về công thức, độ bóng và màu sắc Peptide Lip Tint ở biểu mẫu bên cạnh.'
                  )}
                </p>
              </div>
            ) : (
              filteredReviews.map((item) => {
                const shadeInfo = SHADES.find((s) => s.name === item.shade);
                const canDelete = Boolean(user && (user.uid === item.ownerId || isAdmin));
                return (
                  <article
                    key={item.id}
                    className="rounded-3xl border p-6"
                    style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--line)' }}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <StarRow rating={item.rating} />
                        <h3 className="mt-2 font-display font-bold text-[19px] leading-snug">
                          {item.title}
                        </h3>
                      </div>

                      {canDelete && (
                        <button
                          type="button"
                          onClick={() => void handleDelete(item)}
                          aria-label={tr('Delete review', 'Xóa đánh giá')}
                          className="p-1.5 rounded-full opacity-60 hover:opacity-100 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>

                    <p className="mt-2.5 text-[15px] leading-relaxed" style={{ color: 'var(--ink)' }}>
                      {item.comment}
                    </p>

                    <div
                      className="mt-4 pt-3 border-t flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13px]"
                      style={{ borderColor: 'var(--line)', color: 'var(--muted)' }}
                    >
                      <span className="font-semibold" style={{ color: 'var(--ink)' }}>
                        {item.authorName}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1.5">
                        {shadeInfo && (
                          <span
                            className="w-2.5 h-2.5 rounded-full"
                            style={{ backgroundColor: shadeInfo.color }}
                          />
                        )}
                        {item.shade}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{PRODUCT_LABEL_BI[item.productType][lang]}</span>
                      {item.createdAt && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">
                            {item.createdAt.toLocaleDateString()}
                          </span>
                        </>
                      )}
                    </div>
                  </article>
                );
              })
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
