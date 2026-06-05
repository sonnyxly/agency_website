import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight,
  CheckCircle2,
  Globe,
  Mail,
  MessageCircle,
  Phone,
} from 'lucide-react'
import Reveal from './ui/Reveal'
import { contact } from '../data/content'

// Ánh xạ tên icon (trong content.js) sang component của lucide-react
const iconMap = {
  phone: Phone,
  message: MessageCircle,
  facebook: Globe,
  mail: Mail,
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function Contact() {
  const { form, ctas } = contact
  const [values, setValues] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setValues((v) => ({ ...v, [name]: value }))
    // Xoá lỗi của trường ngay khi người dùng sửa
    setErrors((err) => (err[name] ? { ...err, [name]: undefined } : err))
  }

  const validate = () => {
    const next = {}
    if (!values.name.trim()) next.name = 'Vui lòng nhập họ tên.'
    if (!values.email.trim()) next.email = 'Vui lòng nhập email.'
    else if (!EMAIL_RE.test(values.email)) next.email = 'Email chưa hợp lệ.'
    if (!values.message.trim()) next.message = 'Vui lòng nhập nội dung.'
    return next
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const next = validate()
    if (Object.keys(next).length) {
      setErrors(next)
      return
    }
    // Không có backend: hiển thị trạng thái cảm ơn.
    // Để gửi thật, thay phần này bằng fetch() tới Formspree/EmailJS.
    setErrors({})
    setSubmitted(true)
  }

  const reset = () => {
    setValues({ name: '', email: '', message: '' })
    setSubmitted(false)
  }

  const fields = [
    { name: 'name', label: form.nameLabel, placeholder: form.namePlaceholder, type: 'text' },
    { name: 'email', label: form.emailLabel, placeholder: form.emailPlaceholder, type: 'email' },
  ]

  return (
    <section id="contact" className="border-t border-line py-24 lg:py-32">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        {/* Cột trái: tiêu đề + CTA liên hệ nhanh */}
        <Reveal>
          <p className="mb-4 flex items-center gap-3 text-sm font-medium uppercase tracking-[0.25em] text-faint">
            <span className="h-px w-10 bg-clay" />
            {contact.eyebrow}
          </p>
          <h2 className="font-serif text-5xl font-semibold leading-[1.05] tracking-tight text-cream sm:text-6xl">
            {contact.headingLines.map((line, i) => (
              <span key={i} className="block">
                {line}
              </span>
            ))}
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">
            {contact.description}
          </p>

          {/* Nút liên hệ nhanh — thay href "#" bằng thông tin thật */}
          <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {ctas.map((cta) => {
              const Icon = iconMap[cta.icon] ?? Mail
              return (
                <a
                  key={cta.label}
                  href={cta.href}
                  className="group flex items-center gap-3 rounded-xl border border-line bg-surface px-4 py-3 transition-colors hover:border-clay hover:bg-surface-2"
                >
                  <span className="flex h-10 w-10 flex-none items-center justify-center rounded-lg bg-clay/15 text-clay transition-colors group-hover:bg-clay group-hover:text-ink">
                    <Icon size={18} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold text-cream">
                      {cta.label}
                    </span>
                    <span className="block truncate text-xs text-faint">
                      {cta.sublabel}
                    </span>
                  </span>
                </a>
              )
            })}
          </div>
        </Reveal>

        {/* Cột phải: biểu mẫu */}
        <Reveal delay={0.1}>
          <div className="rounded-2xl border border-line bg-surface p-6 sm:p-8 lg:p-10">
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center py-10 text-center"
                >
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-clay/15 text-clay">
                    <CheckCircle2 size={32} />
                  </span>
                  <h3 className="mt-6 font-serif text-2xl font-semibold text-cream">
                    {form.successTitle}
                  </h3>
                  <p className="mt-3 max-w-sm text-muted">{form.successBody}</p>
                  <button
                    type="button"
                    onClick={reset}
                    className="mt-8 text-sm font-medium text-clay underline-offset-4 hover:underline"
                  >
                    {form.resend}
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  noValidate
                  className="flex flex-col gap-5"
                >
                  {fields.map((field) => (
                    <Field
                      key={field.name}
                      {...field}
                      value={values[field.name]}
                      error={errors[field.name]}
                      onChange={handleChange}
                    />
                  ))}

                  {/* Nội dung */}
                  <div>
                    <label
                      htmlFor="message"
                      className="mb-2 block text-sm font-medium text-cream"
                    >
                      {form.messageLabel}
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      value={values.message}
                      onChange={handleChange}
                      placeholder={form.messagePlaceholder}
                      className={`w-full resize-none rounded-xl border bg-ink px-4 py-3 text-cream placeholder:text-faint focus:outline-none focus:ring-2 focus:ring-clay/60 ${
                        errors.message ? 'border-red-400/70' : 'border-line'
                      }`}
                    />
                    {errors.message && <ErrorText>{errors.message}</ErrorText>}
                  </div>

                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.98 }}
                    className="group mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-clay px-7 py-3.5 text-base font-semibold text-ink transition-colors hover:bg-clay-soft"
                  >
                    {form.submit}
                    <ArrowRight
                      size={18}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </motion.button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

// Trường nhập liệu một dòng
function Field({ name, label, placeholder, type, value, error, onChange }) {
  return (
    <div>
      <label
        htmlFor={name}
        className="mb-2 block text-sm font-medium text-cream"
      >
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`w-full rounded-xl border bg-ink px-4 py-3 text-cream placeholder:text-faint focus:outline-none focus:ring-2 focus:ring-clay/60 ${
          error ? 'border-red-400/70' : 'border-line'
        }`}
      />
      {error && <ErrorText>{error}</ErrorText>}
    </div>
  )
}

function ErrorText({ children }) {
  return <p className="mt-1.5 text-xs text-red-400">{children}</p>
}
