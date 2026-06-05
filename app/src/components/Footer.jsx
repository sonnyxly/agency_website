import { footer } from '../data/content'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-line bg-ink-soft">
      <div className="mx-auto max-w-6xl px-6 py-16 lg:px-8">
        {/* Liên kết */}
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <p className="font-serif text-xl font-semibold text-cream">
              {footer.tagline}
            </p>
          </div>
          {footer.columns.map((col) => (
            <div key={col.title}>
              <h3 className="text-sm font-semibold uppercase tracking-[0.15em] text-faint">
                {col.title}
              </h3>
              <ul className="mt-4 space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-muted transition-colors hover:text-clay"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Dòng chữ thương hiệu cỡ lớn */}
        <div className="mt-16 overflow-hidden border-t border-line pt-10">
          <p className="select-none text-center font-serif text-[13vw] font-semibold leading-none tracking-tight text-cream/95 lg:text-[150px]">
            {footer.wordmark}
          </p>
        </div>

        <p className="mt-10 text-center text-xs text-faint">
          © {year} {footer.wordmark}. Bảo lưu mọi quyền.
        </p>
      </div>
    </footer>
  )
}
