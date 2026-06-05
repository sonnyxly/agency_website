// -------------------------------------------------------------------------
// Toàn bộ nội dung tiếng Việt + dữ liệu của trang nằm tập trung ở đây.
// Chủ website chỉ cần sửa file này để cập nhật nội dung, ảnh, liên kết.
// (Hình ảnh dùng placeholder từ Unsplash — thay bằng ảnh thật khi có.)
// -------------------------------------------------------------------------

export const brand = {
  name: 'Hà Nội Web Designs',
  short: 'HNWD',
}

// Liên kết điều hướng trên thanh menu (cuộn mượt tới từng mục)
export const navLinks = [
  { label: 'Dự án', href: '#portfolio' },
  { label: 'Đội ngũ', href: '#about' },
  { label: 'Quy trình', href: '#process' },
  { label: 'Liên hệ', href: '#contact' },
]

// Hero
export const hero = {
  eyebrow: 'Hà Nội Web Designs',
  titleLines: ['Website doanh nghiệp', '— đúng tầm.'],
  description:
    'Chúng tôi thiết kế những website cao cấp, tinh tế giúp doanh nghiệp của bạn khẳng định vị thế và chinh phục khách hàng ngay từ ấn tượng đầu tiên.',
  ctaPrimary: { label: 'Bắt đầu dự án', href: '#contact' },
  ctaSecondary: { label: 'Xem dự án', href: '#portfolio' },
}

// Dự án / Portfolio — phần tử đầu tiên là dự án nổi bật (featured)
export const projects = [
  {
    title: 'Lumière Duplex Residences',
    category: 'Bất động sản cao cấp',
    description:
      'Trải nghiệm bất động sản hạng sang với không gian sống tinh tế và đẳng cấp.',
    image:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80',
    featured: true,
  },
  {
    title: 'The Serenity Villa',
    category: 'Kiến trúc nghỉ dưỡng',
    description: 'Biệt thự nghỉ dưỡng hoà quyện cùng thiên nhiên.',
    image:
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
    featured: false,
  },
  {
    title: 'Atelier Furniture',
    category: 'Nội thất thiết kế',
    description: 'Thương hiệu nội thất thủ công tinh xảo, sang trọng.',
    image:
      'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=1200&q=80',
    featured: false,
  },
]

// Đội ngũ / Team
export const about = {
  eyebrow: 'Đội ngũ',
  heading: 'Những con người đứng sau từng dự án',
  description:
    'Chúng tôi là một đội ngũ nhỏ nhưng tận tâm — kết hợp tư duy chiến lược, thiết kế tinh tế và kỹ thuật vững vàng để tạo nên những website xứng tầm thương hiệu của bạn.',
}

export const team = [
  {
    name: 'Minh Trần',
    role: 'Giám đốc Sáng tạo',
    image:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Hoàng Nguyễn',
    role: 'Trưởng phòng Thiết kế',
    image:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Lạc Phạm',
    role: 'Kỹ sư Lập trình',
    image:
      'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=800&q=80',
  },
]

// Quy trình / Process
export const process = {
  eyebrow: 'Quy trình',
  heading: 'Cách chúng tôi làm việc',
  steps: [
    {
      number: '01',
      title: 'Discovery',
      subtitle: 'Khám phá',
      description:
        'Lắng nghe, tìm hiểu mục tiêu kinh doanh và khách hàng của bạn để định hình chiến lược.',
    },
    {
      number: '02',
      title: 'Design',
      subtitle: 'Thiết kế',
      description:
        'Phác thảo giao diện cao cấp, tinh chỉnh từng chi tiết cho đến khi hoàn hảo.',
    },
    {
      number: '03',
      title: 'Build',
      subtitle: 'Phát triển',
      description:
        'Lập trình website nhanh, chuẩn SEO và mượt mà trên mọi thiết bị.',
    },
    {
      number: '04',
      title: 'Launch',
      subtitle: 'Ra mắt',
      description:
        'Bàn giao, đưa website lên sóng và đồng hành cùng bạn sau khi ra mắt.',
    },
  ],
}

// Liên hệ / Contact
export const contact = {
  eyebrow: 'Liên hệ',
  headingLines: ['Bắt đầu', 'Dự án.'],
  description:
    'Hãy chia sẻ ý tưởng của bạn. Chúng tôi sẽ phản hồi trong vòng 24 giờ với những đề xuất đầu tiên.',
  form: {
    nameLabel: 'Họ và tên',
    namePlaceholder: 'Nguyễn Văn A',
    emailLabel: 'Email',
    emailPlaceholder: 'ban@congty.vn',
    messageLabel: 'Nội dung',
    messagePlaceholder: 'Mô tả ngắn gọn về dự án của bạn…',
    submit: 'Gửi yêu cầu',
    sending: 'Đang gửi…',
    successTitle: 'Cảm ơn bạn!',
    successBody:
      'Yêu cầu của bạn đã được ghi nhận. Chúng tôi sẽ liên hệ lại trong thời gian sớm nhất.',
    resend: 'Gửi yêu cầu khác',
  },
  // CTA liên hệ nhanh — thay href "#" bằng thông tin thật của bạn.
  ctas: [
    { label: 'Gọi ngay', sublabel: '+84 000 000 000', href: '#', icon: 'phone' },
    { label: 'Zalo', sublabel: 'Chat với chúng tôi', href: '#', icon: 'message' },
    { label: 'Facebook', sublabel: '/hanoiwebdesigns', href: '#', icon: 'facebook' },
    { label: 'Email', sublabel: 'hello@hanoiwebdesigns.vn', href: '#', icon: 'mail' },
  ],
}

// Footer
export const footer = {
  wordmark: 'HÀ NỘI WEB DESIGNS',
  tagline: 'Website doanh nghiệp — đúng tầm.',
  columns: [
    {
      title: 'Dịch vụ',
      links: [
        { label: 'Thiết kế website', href: '#' },
        { label: 'Thương hiệu', href: '#' },
        { label: 'Tối ưu SEO', href: '#' },
        { label: 'Bảo trì', href: '#' },
      ],
    },
    {
      title: 'Khám phá',
      links: [
        { label: 'Dự án', href: '#portfolio' },
        { label: 'Đội ngũ', href: '#about' },
        { label: 'Quy trình', href: '#process' },
        { label: 'Liên hệ', href: '#contact' },
      ],
    },
    {
      title: 'Kết nối',
      links: [
        { label: 'Facebook', href: '#' },
        { label: 'Instagram', href: '#' },
        { label: 'LinkedIn', href: '#' },
        { label: 'Zalo', href: '#' },
      ],
    },
  ],
}
