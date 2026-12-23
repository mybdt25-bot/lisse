import { RHODE_MEDIA } from './rhodeData';

export interface BiText {
  en: string;
  vi: string;
}

export const OPERATIONS_DATA = {
  intro: {
    en: 'Independent B2C online storefront based in Ho Chi Minh City, focused on authentic Rhode Peptide Lip Tint with domestic Vietnam delivery and responsive care.',
    vi: 'Cửa hàng trực tuyến B2C độc lập đặt tại TP.HCM, tập trung phân phối Rhode Peptide Lip Tint chính hãng kèm dịch vụ giao hàng toàn quốc và chăm sóc minh bạch.',
  },
  tech: [
    {
      label: { en: 'Online Storefront', vi: 'Cửa hàng trực tuyến' },
      detail: {
        en: 'Clean cream, taupe, and white storefront built for mobile and desktop browsing with dedicated product pages, shade guides, and transparent shopping bag checkout.',
        vi: 'Giao diện tối giản tông kem, nâu taupe và trắng tối ưu trên cả di động và máy tính, tích hợp trang chi tiết sản phẩm, bảng màu và giỏ hàng minh bạch.',
      },
    },
    {
      label: { en: 'Data Privacy & Consent', vi: 'Bảo mật dữ liệu & Quyền đồng ý' },
      detail: {
        en: 'HTTPS/TLS encryption, verified Google Sign-In, strict access rules isolating personal records, and active unticked opt-in consent aligned with Vietnam Law No. 91/2025/QH15 and Decree 330/2026/ND-CP.',
        vi: 'Mã hóa HTTPS/TLS, đăng nhập Google an toàn, phân quyền tách biệt dữ liệu cá nhân và cơ chế tích chọn đồng ý chủ động theo Luật Bảo vệ dữ liệu cá nhân số 91/2025/QH15 và Nghị định 330/2026/NĐ-CP.',
      },
    },
  ],
  fulfillment: [
    {
      label: { en: 'Domestic Delivery', vi: 'Giao hàng nội địa Việt Nam' },
      detail: {
        en: 'Ho Chi Minh City and Hanoi receive priority 1–2 business day dispatch; nationwide orders ship via trusted couriers in 3–5 business days with live tracking updates.',
        vi: 'Ưu tiên giao nhanh 1–2 ngày làm việc tại TP.HCM và Hà Nội; giao hàng toàn quốc qua đối tác uy tín trong 3–5 ngày kèm mã theo dõi vận đơn.',
      },
    },
    {
      label: { en: 'Sourcing & Inventory', vi: 'Nguồn hàng & Quản lý tồn kho' },
      detail: {
        en: 'Authorized supply channels, intact original boxes, batch lot verification before dispatch, and demand-led restocking based on real shade preferences across Ribbon, Toast, Raspberry Jelly, and Salty Tan.',
        vi: 'Nguồn hàng minh bạch, giữ nguyên hộp gốc và kiểm tra mã lô trước khi đóng gói. Tồn kho được cân đối theo nhu cầu thực tế của từng màu son.',
      },
    },
  ],
  service: [
    {
      label: { en: 'Support Channels', vi: 'Kênh hỗ trợ khách hàng' },
      detail: {
        en: 'Direct shade advice and order help via email, Facebook Messenger, and Zalo for customers who have opted in to receive updates.',
        vi: 'Tư vấn chọn màu và giải đáp đơn hàng trực tiếp qua email, Facebook Messenger và Zalo cho khách hàng đã đồng ý nhận thông báo.',
      },
    },
    {
      label: { en: 'Returns & Loyalty Care', vi: 'Đổi trả & Chăm sóc sau bán' },
      detail: {
        en: 'Clear return conditions for unopened sealed items, prompt replacement for transit damage, loyalty points on repeat orders, and optional reorder reminders.',
        vi: 'Điều kiện đổi trả rõ ràng cho sản phẩm nguyên seal, hỗ trợ xử lý nhanh khi hư hỏng vận chuyển, tích điểm cho lần mua sau và nhắc đặt lại tùy chọn.',
      },
    },
  ],
  channels: [
    {
      name: 'TikTok',
      role: {
        en: 'Main discovery channel for short texture clips, 1-vs-2 layer wear tests, and honest micro-creator reviews.',
        vi: 'Kênh khám phá chính với video ngắn thử chất son, so sánh 1–2 lớp và đánh giá chân thực từ micro-creator.',
      },
    },
    {
      name: 'Facebook & Messenger',
      role: {
        en: 'Community reach, shade comparisons, direct questions, and responsive customer support.',
        vi: 'Kết nối cộng đồng, chia sẻ bảng màu, giải đáp thắc mắc và hỗ trợ khách hàng nhanh chóng.',
      },
    },
    {
      name: 'Zalo & Email',
      role: {
        en: 'Order confirmations, delivery updates, welcome shade guides, and opted-in restock notifications.',
        vi: 'Xác nhận đơn hàng, cập nhật giao vận, gửi cẩm nang chọn màu và thông báo hàng về cho khách đã đăng ký.',
      },
    },
    {
      name: 'Instagram',
      role: {
        en: 'Minimalist product photography, Reels, and authentic community posts.',
        vi: 'Hình ảnh sản phẩm tối giản, Reels và nội dung chia sẻ thực tế từ khách hàng.',
      },
    },
  ],
};

export const FINANCIAL_DATA = {
  note: {
    en: 'Base-case Year 1 planning target anchored on Rhode’s USD $20 (~520,000₫) US reference retail price per 10 ml tube. Exact Vietnam pricing and profit depend on confirmed landed supplier costs.',
    vi: 'Mục tiêu kế hoạch năm đầu dựa trên giá tham chiếu $20 (~520.000₫) mỗi tuýp 10 ml. Giá bán chính thức và lợi nhuận tại Việt Nam phụ thuộc vào báo giá nhập khẩu thực tế.',
  },
  metrics: [
    {
      label: { en: 'Reference retail price', vi: 'Giá bán tham chiếu' },
      value: '$20',
      sub: { en: '~520.000₫ per 10 ml tube', vi: '~520.000₫ mỗi tuýp 10 ml' },
    },
    {
      label: { en: 'Pilot annual target', vi: 'Mục tiêu năm đầu' },
      value: '4,350',
      sub: { en: 'units · ~360 tubes per month', vi: 'tuýp · khoảng 360 tuýp/tháng' },
    },
    {
      label: { en: 'Projected annual sales', vi: 'Doanh thu kế hoạch' },
      value: '$87,000',
      sub: { en: '~2.26 billion VND at 26k/USD', vi: '~2,26 tỷ VNĐ (26.000₫/USD)' },
    },
    {
      label: { en: 'Profitability approach', vi: 'Nguyên tắc lợi nhuận' },
      value: 'Verified',
      sub: { en: 'Set after landed supplier quotes', vi: 'Xác nhận sau báo giá nhập hàng' },
    },
  ],
  pricingStrategy: [
    {
      element: { en: 'Positioning', vi: 'Định vị giá' },
      approach: {
        en: 'Accessible premium — compete on product authenticity, transparent information, and care experience rather than lowest price.',
        vi: 'Phân khúc cận cao cấp dễ tiếp cận — cạnh tranh bằng hàng chính hãng, thông tin rõ ràng và trải nghiệm mua sắm thay vì giảm giá sâu.',
      },
    },
    {
      element: { en: 'Single & Bundles', vi: 'Son lẻ & Bộ combo' },
      approach: {
        en: '$20 single reference price, plus Duo ($38, save $2), Trio ($56, save $4), and 4-Shade Set ($74, save $6) with modest bundle value.',
        vi: 'Son lẻ $20 tham chiếu cùng Duo ($38), Trio ($56) và Bộ 4 màu ($74) mang lại mức tiết kiệm nhẹ nhàng hợp lý.',
      },
    },
    {
      element: { en: 'First-order perk', vi: 'Ưu đãi đơn đầu tiên' },
      approach: {
        en: 'Free standard shipping on orders $38+ or a small gift instead of frequent deep discounting.',
        vi: 'Ưu tiên miễn phí vận chuyển cho đơn từ $38 hoặc quà nhỏ thay vì khuyến mãi phá giá thường xuyên.',
      },
    },
    {
      element: { en: 'Full transparency', vi: 'Minh bạch chi phí' },
      approach: {
        en: 'Product price, estimated VND equivalent, delivery fee, and payment options are shown clearly before checkout.',
        vi: 'Giá sản phẩm, mức quy đổi VNĐ, phí giao hàng và phương thức thanh toán luôn hiển thị rõ trước khi đặt.',
      },
    },
  ],
  salesForecast: [
    {
      quarter: 'Q1',
      share: '10%',
      units: 435,
      revenue: 8700,
      focus: {
        en: 'Store launch, product guides, and initial micro-creator reviews',
        vi: 'Ra mắt cửa hàng, cẩm nang chọn màu và đợt đánh giá đầu tiên',
      },
    },
    {
      quarter: 'Q2',
      share: '20%',
      units: 870,
      revenue: 17400,
      focus: {
        en: 'Expand creator partnerships, SEO articles, and small test campaigns',
        vi: 'Mở rộng hợp tác creator, bài viết SEO và chiến dịch thử nghiệm nhỏ',
      },
    },
    {
      quarter: 'Q3',
      share: '30%',
      units: 1305,
      revenue: 26100,
      focus: {
        en: 'Highlight honest customer reviews, community content, and Duo/Trio bundles',
        vi: 'Đẩy mạnh đánh giá thực tế, nội dung cộng đồng và bộ Duo/Trio',
      },
    },
    {
      quarter: 'Q4',
      share: '40%',
      units: 1740,
      revenue: 34800,
      focus: {
        en: 'Seasonal gift sets, loyalty rewards, and returning customer offers',
        vi: 'Bộ quà theo mùa, đổi điểm thành viên và ưu đãi khách hàng thân thiết',
      },
    },
  ],
};

export const TEAM_DATA = {
  intro: {
    en: 'Our five-member independent retail team operates out of Ho Chi Minh City, curating authentic Rhode Peptide Lip Tint for beauty shoppers in Vietnam.',
    vi: 'Đội ngũ 5 thành viên điều hành cửa hàng bán lẻ độc lập đặt tại TP.HCM, mang Rhode Peptide Lip Tint chính hãng và trải nghiệm mua sắm minh bạch đến khách hàng Việt Nam.',
  },
  storeTeam: [
    {
      name: 'Tường My',
      role: { en: 'CEO / General Manager', vi: 'Giám đốc điều hành' },
      focus: {
        en: 'Overall direction, team coordination, and key operating decisions.',
        vi: 'Định hướng chiến lược, điều phối đội ngũ và đưa ra quyết định vận hành trọng tâm.',
      },
    },
    {
      name: 'Hạnh Nghi',
      role: { en: 'Marketing Manager', vi: 'Quản lý Marketing' },
      focus: {
        en: 'Campaign planning, social media content, micro-creator partnerships, and brand awareness.',
        vi: 'Lập kế hoạch chiến dịch, nội dung mạng xã hội, hợp tác creator và phát triển nhận diện.',
      },
    },
    {
      name: 'Ngọc Ý',
      role: { en: 'E-commerce & Sales Manager', vi: 'Quản lý TMĐT & Bán hàng' },
      focus: {
        en: 'Online storefront operations, product pages, order flow, payments, and customer experience.',
        vi: 'Vận hành cửa hàng trực tuyến, trang sản phẩm, quy trình đặt hàng, thanh toán và trải nghiệm mua.',
      },
    },
    {
      name: 'Thanh Huyền',
      role: { en: 'Operations Manager', vi: 'Quản lý Vận hành' },
      focus: {
        en: 'Product sourcing, inventory control, protective packaging, Vietnam delivery, and returns.',
        vi: 'Nguồn hàng, quản lý tồn kho, đóng gói bảo vệ, giao nhận nội địa và xử lý đổi trả.',
      },
    },
    {
      name: 'Trang Thảo',
      role: { en: 'Finance Manager', vi: 'Quản lý Tài chính' },
      focus: {
        en: 'Budgeting, cost control, revenue tracking, cash flow, and transparent financial reporting.',
        vi: 'Quản lý ngân sách, kiểm soát chi phí, theo dõi doanh thu, dòng tiền và báo cáo tài chính.',
      },
    },
  ],
  brandOrigin: {
    en: 'Rhode was founded in June 2022 by Hailey Rhode Bieber alongside co-founders Michael D. Ratner and Lauren Ratner. In 2025, e.l.f. Beauty completed its acquisition of Rhode while Hailey Bieber remained Founder, Chief Creative Officer, and Head of Innovation. lisse operates separately as an independent Vietnam retailer.',
    vi: 'Thương hiệu Rhode được sáng lập vào tháng 6/2022 bởi Hailey Rhode Bieber cùng hai đồng sáng lập Michael D. Ratner và Lauren Ratner. Năm 2025, e.l.f. Beauty hoàn tất thương vụ mua lại Rhode trong khi Hailey Bieber tiếp tục giữ vai trò Nhà sáng lập và Giám đốc Sáng tạo. lisse hoạt động độc lập với tư cách nhà bán lẻ tại Việt Nam.',
  },
};

export const RISKS_DATA = [
  {
    category: { en: 'Counterfeit & Authenticity', vi: 'Rủi ro hàng giả' },
    severity: { en: 'High', vi: 'Cao' },
    risk: {
      en: 'Shoppers face uncertainty about authenticity when buying imported lip care online in Vietnam.',
      vi: 'Khách hàng lo ngại về nguồn gốc chính hãng khi mua mỹ phẩm nhập khẩu trực tuyến tại Việt Nam.',
    },
    mitigation: {
      en: 'Source strictly through verified channels, preserve original cartons and batch codes, share real photos, and publish honest customer reviews.',
      vi: 'Chỉ nhập qua nguồn minh bạch, giữ nguyên hộp gốc và mã lô sản xuất, dùng hình ảnh thật và công khai đánh giá trung thực.',
    },
  },
  {
    category: { en: 'Price Sensitivity', vi: 'Nhạy cảm về giá' },
    severity: { en: 'Medium', vi: 'Trung bình' },
    risk: {
      en: 'The USD $20 (~520.000₫) reference price can feel premium to younger shoppers after shipping and duties.',
      vi: 'Mức giá tham chiếu $20 (~520.000₫) có thể cao đối với nhóm khách hàng trẻ sau khi cộng phí vận chuyển.',
    },
    mitigation: {
      en: 'Offer modest Duo/Trio savings, free shipping perks on first orders, and clear ingredient/value comparisons rather than misleading discounts.',
      vi: 'Cung cấp bộ Duo/Trio tiết kiệm nhẹ, miễn phí vận chuyển cho đơn từ $38 và minh bạch giá trị sản phẩm.',
    },
  },
  {
    category: { en: 'Competition & Trends', vi: 'Cạnh tranh & Xu hướng' },
    severity: { en: 'Medium', vi: 'Trung bình' },
    risk: {
      en: 'Strong rivals including Laneige, Summer Fridays, Glossier, and Tower 28 compete in everyday lip care.',
      vi: 'Cạnh tranh từ các thương hiệu cùng phân khúc như Laneige, Summer Fridays, Glossier và Tower 28.',
    },
    mitigation: {
      en: 'Differentiate through Rhode’s hybrid care-plus-colour positioning, clear shade guides, honest community reviews, and attentive local care.',
      vi: 'Tạo khác biệt nhờ thế mạnh dưỡng kết hợp sắc màu trong trẻo, bảng màu dễ chọn và dịch vụ chăm sóc tận tâm.',
    },
  },
  {
    category: { en: 'Data & Legal Compliance', vi: 'Pháp lý & Dữ liệu' },
    severity: { en: 'High', vi: 'Cao' },
    risk: {
      en: 'Imported cosmetic rules, intellectual property respect, and Vietnam personal data protection obligations.',
      vi: 'Quy định nhập khẩu mỹ phẩm, bản quyền hình ảnh và nghĩa vụ bảo vệ dữ liệu cá nhân tại Việt Nam.',
    },
    mitigation: {
      en: 'Use an original store identity (lisse), obtain explicit unticked opt-in consent per Law No. 91/2025/QH15, and provide easy unsubscribe options.',
      vi: 'Xây dựng tên cửa hàng riêng (lisse), xin sự đồng ý chủ động theo Luật 91/2025/QH15 và hỗ trợ hủy đăng ký bất kỳ lúc nào.',
    },
  },
];

export const APPENDIX_DATA = {
  intro: {
    en: 'Brand policy summaries, privacy commitments, authorized product info, and our complete product photography gallery.',
    vi: 'Tổng hợp chính sách cửa hàng, cam kết bảo mật dữ liệu, thông tin sản phẩm minh bạch và kho hình ảnh thực tế.',
  },
  documents: [
    {
      title: { en: 'Authenticity & Batch Verification', vi: 'Chính sách xác thực & Mã lô' },
      meta: { en: 'Original box · Sealed', vi: 'Nguyên hộp · Nguyên seal' },
      detail: {
        en: 'Every order ships with intact original carton and visible batch lot code so customers can verify their 10 ml Rhode Peptide Lip Tint on arrival.',
        vi: 'Mỗi đơn hàng đều đi kèm hộp gốc nguyên seal và mã lô sản xuất rõ ràng giúp khách hàng chủ động kiểm tra ngay khi nhận hàng.',
      },
    },
    {
      title: { en: 'Data Privacy & Marketing Opt-in', vi: 'Bảo mật dữ liệu & Đồng ý nhận tin' },
      meta: { en: 'Law No. 91/2025/QH15', vi: 'Luật số 91/2025/QH15' },
      detail: {
        en: 'Marketing emails and Zalo notifications require an active unticked opt-in box. Subscribers may request deletion or unsubscribe anytime.',
        vi: 'Thông báo tiếp thị qua email và Zalo chỉ gửi khi khách hàng chủ động tích chọn đồng ý. Bạn có thể hủy đăng ký hoặc yêu cầu xóa dữ liệu bất kỳ lúc nào.',
      },
    },
    {
      title: { en: 'Ingredients & Product Notes', vi: 'Thành phần & Lưu ý sản phẩm' },
      meta: { en: '10 ml · Cosmetic care', vi: '10 ml · Chăm sóc mỹ phẩm' },
      detail: {
        en: 'Formulated with peptides, shea butter, vitamin E, babassu oil, and cupuaçu seed butter. Identified as vegan and cruelty-free by Rhode and Sephora.',
        vi: 'Chứa peptides, bơ hạt mỡ, vitamin E, dầu babassu và bơ hạt cupuaçu. Thuần chay và không thử nghiệm trên động vật theo công bố từ Rhode và Sephora.',
      },
    },
    {
      title: { en: 'Vietnam Shipping & Payments', vi: 'Giao hàng & Thanh toán tại VN' },
      meta: { en: 'HCMC · Hanoi · Nationwide', vi: 'TP.HCM · Hà Nội · Toàn quốc' },
      detail: {
        en: 'Transparent pricing before checkout supporting Bank Transfer, E-wallet, and Cash on Delivery (COD) with priority dispatch in HCMC and Hanoi.',
        vi: 'Hiển thị tổng chi phí rõ ràng trước khi đặt hàng, hỗ trợ Chuyển khoản, Ví điện tử và COD với ưu tiên giao nhanh tại TP.HCM và Hà Nội.',
      },
    },
  ],
  photos: [
    {
      src: RHODE_MEDIA.tintSetHero,
      label: { en: 'The 4-Shade Lip Tint Set', vi: 'Bộ 4 màu Peptide Lip Tint' },
      position: 'center center',
    },
    {
      src: RHODE_MEDIA.ribbonTube,
      label: { en: 'Ribbon — Sheer baby pink', vi: 'Ribbon — Hồng baby trong trẻo' },
      position: 'center center',
    },
    {
      src: RHODE_MEDIA.toastTube,
      label: { en: 'Toast — Warm rose taupe', vi: 'Toast — Hồng đất ấm áp' },
      position: '23% 50%',
    },
    {
      src: RHODE_MEDIA.raspberryTube,
      label: { en: 'Raspberry Jelly — Crushed berry', vi: 'Raspberry Jelly — Đỏ berry tươi' },
      position: '23% 50%',
    },
    {
      src: RHODE_MEDIA.saltyTanTube,
      label: { en: 'Salty Tan — Soft mauve (Scented only)', vi: 'Salty Tan — Hồng mauve (Chỉ bản có mùi)' },
      position: '23% 50%',
    },
    {
      src: RHODE_MEDIA.ribbonLook,
      label: { en: 'Ribbon — Sheer pink on lips', vi: 'Ribbon — Hồng baby trên môi' },
      position: 'center 25%',
    },
    {
      src: RHODE_MEDIA.toastModelLook,
      label: { en: 'Toast — Rose taupe portrait', vi: 'Toast — Hồng đất trên mẫu' },
      position: 'center 30%',
    },
    {
      src: RHODE_MEDIA.raspberryLook,
      label: { en: 'Raspberry Jelly — Berry portrait', vi: 'Raspberry Jelly — Đỏ berry trên mẫu' },
      position: 'center 35%',
    },
    {
      src: RHODE_MEDIA.raspberrySwatch,
      label: { en: 'Gel texture swatch', vi: 'Chất son thực tế — Gel mịn bóng' },
      position: 'center center',
    },
    {
      src: RHODE_MEDIA.raspberryMacro,
      label: { en: 'Glossy finish macro', vi: 'Cận cảnh độ bóng' },
      position: 'center center',
    },
    {
      src: RHODE_MEDIA.raspberryFeature,
      label: { en: 'Raspberry Jelly editorial', vi: 'Ảnh chiến dịch Berry' },
      position: 'center center',
    },
    {
      src: RHODE_MEDIA.toastLook,
      label: { en: 'Toast — Close-up application', vi: 'Toast — Cận cảnh thoa son' },
      position: 'center center',
    },
    {
      src: RHODE_MEDIA.saltyTanLook,
      label: { en: 'Salty Tan — On-lips finish', vi: 'Salty Tan — Ảnh lên môi thực tế' },
      position: 'center center',
    },
    {
      src: RHODE_MEDIA.tintSetIngredients,
      label: { en: 'Sheer hydrated lip glaze', vi: 'Độ bóng mượt tự nhiên' },
      position: 'center center',
    },
    {
      src: RHODE_MEDIA.packagingRecycling,
      label: { en: 'Recyclable tube & carton', vi: 'Tuýp & hộp giấy tái chế' },
      position: 'center center',
      fit: 'contain' as const,
    },
  ],
};
