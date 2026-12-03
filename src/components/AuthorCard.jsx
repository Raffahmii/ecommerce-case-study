import { Mail, ExternalLink, Globe } from 'lucide-react'
import { site } from '../data/site'

// Ikon LinkedIn SVG biar aman
function LinkedinIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.55V9h3.57v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z" />
    </svg>
  )
}

export default function AuthorCard() {
  return (
    <div className="relative overflow-hidden rounded-3xl bg-white border border-brand-200 shadow-xl shadow-brand-900/5">
      {/* Background Pattern & Blob */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#F3FAF5_1px,transparent_1px),linear-gradient(to_bottom,#F3FAF5_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />
      <div className="absolute -top-24 -right-24 w-64 h-64 bg-brand-100 rounded-full blur-3xl opacity-60 pointer-events-none" />
      
      <div className="relative p-6 sm:p-10 flex flex-col md:flex-row items-center gap-8 md:gap-10">
        
        {/* Avatar Section */}
        <div className="relative shrink-0">
          <div className="absolute -inset-1 bg-gradient-to-br from-brand-400 to-brand-700 rounded-3xl blur opacity-30 animate-pulse" />
          <div className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-3xl bg-gradient-to-br from-brand-700 to-brand-900 text-white grid place-items-center font-extrabold text-4xl shadow-inner border border-brand-600/50">
            {site.initials}
          </div>
        </div>

        {/* Info Section */}
        <div className="flex-1 text-center md:text-left">
          <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4 mb-2">
            <h3 className="text-2xl font-extrabold text-ink tracking-tight">{site.name}</h3>
            <span className="inline-flex items-center rounded-full bg-brand-100 px-3 py-1 text-xs font-semibold text-brand-800 ring-1 ring-inset ring-brand-500/20">
              {site.role}
            </span>
          </div>
          
          <p className="text-sm sm:text-base text-muted leading-relaxed max-w-2xl mx-auto md:mx-0 mb-6">
            {site.bio}
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
            <a 
              href={`mailto:${site.email}`} 
              className="inline-flex items-center gap-2 rounded-xl bg-white border border-line px-4 py-2.5 text-xs font-semibold text-ink hover:border-brand-400 hover:shadow-sm transition-all"
            >
              <Mail size={16} /> Email
            </a>
            <a 
              href={site.linkedin} 
              target="_blank" 
              rel="noreferrer noopener" 
              className="inline-flex items-center gap-2 rounded-xl bg-white border border-line px-4 py-2.5 text-xs font-semibold text-ink hover:border-brand-400 hover:shadow-sm transition-all"
            >
              <LinkedinIcon size={16} /> LinkedIn
            </a>
            <a 
              href={site.mainPortfolioUrl} 
              target="_blank" 
              rel="noreferrer noopener" 
              className="group inline-flex items-center gap-2 rounded-xl bg-brand-800 text-white px-5 py-2.5 text-xs font-semibold hover:bg-brand-900 transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5"
            >
              <Globe size={16} /> Kunjungi Portfolio Utama
              <ExternalLink size={14} className="opacity-50 group-hover:opacity-100 transition-opacity" />
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}