export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-12 px-6 md:px-12">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="text-center md:text-left">
          <p className="font-display font-semibold text-lg">
            <span className="text-gradient">Eyob Tigistu</span>
          </p>
          <p className="text-sm text-muted mt-1">Full-Stack Developer</p>
        </div>

        <div className="flex items-center gap-6">
          <a
            href="https://github.com/jobb10m"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted hover:text-accent-cyan transition-colors text-sm"
            data-cursor
          >
            GitHub
          </a>
          <a
            href="mailto:eyob55el@gmail.com"
            className="text-muted hover:text-accent-cyan transition-colors text-sm"
            data-cursor
          >
            Email
          </a>
        </div>

        <p className="text-xs text-muted/70">
          © 2026 Eyob Tigistu. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
