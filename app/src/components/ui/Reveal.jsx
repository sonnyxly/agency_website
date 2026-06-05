import { motion, useReducedMotion } from 'framer-motion'

/**
 * Reveal — primitive hoạt ảnh dùng chung cho mọi mục.
 * Phần tử mờ dần và trượt lên khi cuộn vào khung nhìn (chỉ chạy một lần).
 * Tôn trọng tuỳ chọn "giảm chuyển động" của người dùng.
 *
 * Props:
 *  - delay:  độ trễ (giây) để tạo hiệu ứng stagger
 *  - y:      khoảng trượt ban đầu (px)
 *  - as:     thẻ bao ngoài (mặc định 'div')
 *  - ...rest: className, style, id… truyền thẳng xuống motion element
 */
export default function Reveal({
  children,
  delay = 0,
  y = 24,
  as = 'div',
  className,
  ...rest
}) {
  const reduce = useReducedMotion()
  const MotionTag = motion[as] ?? motion.div

  return (
    <MotionTag
      className={className}
      initial={reduce ? { opacity: 0 } : { opacity: 0, y }}
      whileInView={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay }}
      {...rest}
    >
      {children}
    </MotionTag>
  )
}
