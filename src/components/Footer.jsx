import { Mail, ExternalLink } from 'lucide-react'
import { site } from '../data/site'

// ── Ikon brand (SVG inline, aman dari perubahan lucide-react) ────────────
function GithubIcon({ size = 15, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 .5C5.73.5.5 5.73.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.36-3.87-1.36-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.71.08-.71 1.16.08 1.78 1.2 1.78 1.2 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.7 0-1.26.45-2.29 1.19-3.1-.12-.3-.51-1.48.11-3.08 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.6.24 2.78.12 3.08.74.81 1.19 1.84 1.19 3.1 0 4.43-2.7 5.4-5.26 5.69.41.36.78 1.05.78 2.13v3.15c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5z" />
    </svg>
  )
}

function LinkedinIcon({ size = 15, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.55V9h3.57v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z" />
    </svg>
  )
}

function FiverrIcon({ size = 15, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M9.5 2C6.46 2 4 4.46 4 7.5V9H2v3h2v10h3V12h3V9H7V7.5C7 6.12 8.12 5 9.5 5H10V2h-.5zm4.5 0h-.5v3H14c1.38 0 2.5 1.12 2.5 2.5V7h2V5.5C18.5 3.57 16.43 2 14 2zm3 7h-3v3h3v-3zm-3 3h-3v3h3v-3zm-3 0H8v3h3v-3zm-3 3H5v3h3v-3zm6 0h-3v3h3v-3zm3 0h-3v3h3v-3zm0 3h-3v3h3v-3z" />
    </svg>
  )
}

function LinktreeIcon({ size = 15, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M13.74 1.5h-3.48v6.9L5.57 3.7 3.1 6.16l4.7 4.7H1.5v3.48h6.3l-4.7 4.7 2.47 2.46 4.69-4.7v6.9h3.48v-6.9l4.7 4.7 2.46-2.47-4.7-4.69h6.9v-3.48h-6.9l4.7-4.7-2.47-2.46-4.69 4.7V1.5z" />
    </svg>
  )
}
// ────────────────────────────────────────────────────────────────────────

export default function Footer() {
  return (
    <footer className="bg-brand-900 text-brand-100 mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 grid gap-10 md:grid-cols-3">
        {/* Kolom 1: identitas */}
        <div>
          <div className="flex items-center gap-3">
            <span className="w-11 h-11 rounded-2xl bg-brand-700 text-white grid place-items-center font-semibold">
              {site.initials}
            </span>
            <div>
              <p className="font-semibold text-white">{site.name}</p>
              <p className="text-sm text-brand-200">{site.role}</p>
            </div>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-brand-200">{site.bio}</p>
        </div>

        {/* Kolom 2: kontak */}
        <div>
          <p className="text-xs uppercase tracking-wider text-brand-300 mb-3">
            Kontak
          </p>
          <ul className="space-y-2 text-sm">
            <li>
              <a
                className="inline-flex items-center gap-2 hover:text-white transition-colors"
                href={`mailto:${site.email}`}
              >
                <Mail size={15} /> {site.email}
              </a>
            </li>
            <li>
              <a
                className="inline-flex items-center gap-2 hover:text-white transition-colors"
                href={site.linkedin}
                target="_blank"
                rel="noreferrer noopener"
              >
                <LinkedinIcon size={15} /> LinkedIn
              </a>
            </li>
            <li>
              <a
                className="inline-flex items-center gap-2 hover:text-white transition-colors"
                href={site.fiverr}
                target="_blank"
                rel="noreferrer noopener"
              >
                <FiverrIcon size={15} /> Fiverr
              </a>
            </li>
            <li>
              <a
                className="inline-flex items-center gap-2 hover:text-white transition-colors"
                href={site.linktree}
                target="_blank"
                rel="noreferrer noopener"
              >
                <LinktreeIcon size={15} /> Linktree
              </a>
            </li>
          </ul>
        </div>

        {/* Kolom 3: sumber */}
        <div>
          <p className="text-xs uppercase tracking-wider text-brand-300 mb-3">
            Sumber
          </p>
          <ul className="space-y-2 text-sm">
            <li>
              <a
                className="inline-flex items-center gap-2 hover:text-white transition-colors"
                href={site.githubAnalysis}
                target="_blank"
                rel="noreferrer noopener"
              >
                <GithubIcon size={15} /> Repo analisis
              </a>
            </li>
            <li>
              <a
                className="inline-flex items-center gap-2 hover:text-white transition-colors"
                href={site.mainPortfolioUrl}
                target="_blank"
                rel="noreferrer noopener"
              >
                <ExternalLink size={15} /> Portfolio utama
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-brand-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 text-xs text-brand-300 flex flex-wrap items-center justify-between gap-2">
          <span>
            © {new Date().getFullYear()} {site.name}. Case study personal.
          </span>
          <span>Dibangun dengan React, Vite, dan Tailwind CSS.</span>
        </div>
      </div>
    </footer>
  )
}