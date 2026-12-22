import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import {
  Phone,
  Mail,
  FileText,
  Hash,
  GraduationCap,
  Moon,
  Sun,
  Send,
  ChevronRight,
  Menu,
  X,
} from 'lucide-react'
import { client, urlFor } from '../../sanityClient'

const HEADER_QUERY = `*[_type == "header"][0]{
  topBar {
    udiseCode,
    regNo,
    phone,
    email,
    topNoticeText,
    topNoticeLink
  },
  navbar {
    logo,
    schoolName,
    schoolTagline,
    navLinks[] {
      _key,
      label,
      href
    },
    ctaLabel,
    ctaLink
  }
}`

export default function Header() {
  const [headerData, setHeaderData] = useState(null)
  const [isOpen, setIsOpen] = useState(false)
  const [isDark, setIsDark] = useState(() => {
    return localStorage.getItem('theme') === 'dark'
  })

  // Fetch merged header data from Sanity
  useEffect(() => {
    client
      .fetch(HEADER_QUERY)
      .then((res) => setHeaderData(res))
      .catch((err) => console.error('Header fetch error:', err))
  }, [])

  // Theme ko HTML root element par apply karein
  useEffect(() => {
    const root = document.documentElement
    if (isDark) {
      root.classList.add('dark')
      localStorage.setItem('theme', 'dark')
    } else {
      root.classList.remove('dark')
      localStorage.setItem('theme', 'light')
    }
  }, [isDark])

  // Jab mobile drawer open ho to background page scroll lock kar dein
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  if (!headerData) return null

  const { topBar, navbar } = headerData

  return (
    <>
      {/* Top Announcement Bar */}
      {topBar && (
        <div className="bg-[#0B1F3A] text-white text-xs sm:text-sm">
          <style>{`
            @keyframes notice-glow {
              0%, 100% {
                text-shadow: 0 0 0px rgba(245, 158, 11, 0);
                transform: scale(1);
              }
              50% {
                text-shadow: 0 0 12px rgba(245, 158, 11, 0.75);
                transform: scale(1.03);
              }
            }
            .animate-notice-glow {
              animation: notice-glow 2s ease-in-out infinite;
            }
            .animate-notice-glow:hover {
              animation-play-state: paused;
            }
          `}</style>

          <div className="max-w-7xl mx-auto px-4 py-2 flex flex-col md:flex-row justify-between items-center gap-2 md:gap-8">
            {/* Evenly Spaced Info Items */}
            <div className="w-full md:flex-1 flex flex-wrap justify-center md:justify-between items-center gap-x-4 gap-y-1.5 text-slate-200">
              {topBar.udiseCode && (
                <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                  <Hash className="w-3.5 h-3.5 text-[#F59E0B] shrink-0" />
                  U-DISE: {topBar.udiseCode}
                </span>
              )}
              {topBar.regNo && (
                <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                  <FileText className="w-3.5 h-3.5 text-[#F59E0B] shrink-0" />
                  Reg. No.: {topBar.regNo}
                </span>
              )}
              {topBar.phone && (
                <a
                  href={`tel:${topBar.phone.replace(/\s+/g, '')}`}
                  className="inline-flex items-center gap-1.5 hover:text-[#F59E0B] transition-colors whitespace-nowrap"
                >
                  <Phone className="w-3.5 h-3.5 text-[#F59E0B] shrink-0" />
                  {topBar.phone}
                </a>
              )}
              {topBar.email && (
                <a
                  href={`mailto:${topBar.email}`}
                  className="inline-flex items-center gap-1.5 hover:text-[#F59E0B] transition-colors whitespace-nowrap"
                >
                  <Mail className="w-3.5 h-3.5 text-[#F59E0B] shrink-0" />
                  {topBar.email}
                </a>
              )}
            </div>

            {/* Right Notice + Desktop Theme Toggle */}
            <div
              className={`${
                topBar.topNoticeText ? 'flex' : 'hidden lg:flex'
              } items-center gap-3 sm:gap-4 shrink-0`}
            >
              {topBar.topNoticeText && (
                <Link
                  to={topBar.topNoticeLink || '/admissions'}
                  className="animate-notice-glow inline-flex items-center gap-2 font-semibold text-[#F59E0B] hover:text-amber-300 transition-colors whitespace-nowrap"
                >
                  <span className="relative flex h-2.5 w-2.5 shrink-0">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#F59E0B] opacity-75" />
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#F59E0B]" />
                  </span>
                  <GraduationCap className="w-4 h-4 shrink-0" />
                  <span>{topBar.topNoticeText}</span>
                </Link>
              )}

              {/* Circular Light / Dark Mode Toggle (Desktop only) */}
              <button
                type="button"
                onClick={() => setIsDark((prev) => !prev)}
                aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
                title={isDark ? 'Light Mode' : 'Dark Mode'}
                className="hidden lg:flex w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 border border-white/25 items-center justify-center text-[#F97316] transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer shrink-0"
              >
                {isDark ? (
                  <Sun
                    className="w-4 h-4 transition-transform duration-300 rotate-0"
                    strokeWidth={2}
                  />
                ) : (
                  <Moon
                    className="w-4 h-4 transition-transform duration-300"
                    strokeWidth={2}
                  />
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Sticky Navbar */}
      {navbar && (
        <header className="bg-white border-b border-slate-200/80 shadow-sm sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 py-3">
            <div className="flex justify-between items-center gap-4">
              {/* Logo & School Name */}
              <Link to="/" className="flex items-center gap-3 shrink-0 group">
                {navbar.logo && (
                  <img
                    src={urlFor(navbar.logo).width(120).url()}
                    alt={navbar.schoolName || 'School Logo'}
                    className="h-11 w-11 sm:h-12 sm:w-12 object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                )}
                <div className="leading-tight">
                  <span className="block text-base sm:text-xl font-extrabold text-[#0B1F3A]">
                    {navbar.schoolName}
                  </span>
                  {navbar.schoolTagline && (
                    <span className="block text-[11px] sm:text-xs font-medium text-slate-500 tracking-wide uppercase">
                      {navbar.schoolTagline}
                    </span>
                  )}
                </div>
              </Link>

              {/* Desktop Navigation */}
              <nav className="hidden lg:flex items-center gap-5 xl:gap-6 text-sm xl:text-[15px] font-semibold">
                {navbar.navLinks?.map((link, index) => (
                  <NavLink
                    key={link._key || index}
                    to={link.href || '/'}
                    end={link.href === '/'}
                    className={({ isActive }) => {
                      const showActive = isActive && link.href !== '/'
                      return `relative py-1 transition-colors whitespace-nowrap after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-0.5 after:bg-[#E8792A] after:transition-all after:duration-300 ${
                        showActive
                          ? 'text-[#E8792A] after:w-full'
                          : 'text-[#1E293B] hover:text-[#E8792A] after:w-0 hover:after:w-full'
                      }`
                    }}
                  >
                    {link.label}
                  </NavLink>
                ))}

                {navbar.ctaLabel && (
                  <Link
                    to={navbar.ctaLink || '/contact'}
                    className="inline-flex items-center gap-2 bg-[#E8792A] hover:bg-[#d3671e] text-white px-5 py-2.5 rounded-lg font-semibold shadow-sm hover:shadow-md active:scale-[0.98] transition-all whitespace-nowrap"
                  >
                    <Send className="w-4 h-4" />
                    {navbar.ctaLabel}
                  </Link>
                )}
              </nav>

              {/* Mobile Actions: Theme Toggle + Hamburger */}
              <div className="flex lg:hidden items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setIsDark((prev) => !prev)}
                  aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
                  title={isDark ? 'Light Mode' : 'Dark Mode'}
                  className="w-10 h-10 rounded-xl bg-slate-100/80 hover:bg-orange-50 text-[#E8792A] flex items-center justify-center active:scale-95 transition-all cursor-pointer"
                >
                  {isDark ? (
                    <Sun className="w-5 h-5" strokeWidth={2} />
                  ) : (
                    <Moon className="w-5 h-5" strokeWidth={2} />
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => setIsOpen(true)}
                  aria-label="Open navigation menu"
                  aria-expanded={isOpen}
                  className="p-2.5 rounded-xl text-[#0B1F3A] bg-slate-100/80 hover:bg-orange-50 hover:text-[#E8792A] active:scale-95 transition-all"
                >
                  <Menu className="w-6 h-6" />
                </button>
              </div>
            </div>
          </div>

          {/* Mobile Backdrop Overlay */}
          <div
            onClick={() => setIsOpen(false)}
            aria-hidden="true"
            className={`fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs transition-opacity duration-300 lg:hidden ${
              isOpen
                ? 'opacity-100 pointer-events-auto'
                : 'opacity-0 pointer-events-none'
            }`}
          />

          {/* Left-Side Slide-In Drawer */}
          <aside
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            className={`fixed top-0 left-0 z-50 h-full w-[82%] max-w-xs bg-white shadow-2xl flex flex-col justify-between transition-transform duration-300 ease-out lg:hidden ${
              isOpen ? 'translate-x-0' : '-translate-x-full'
            }`}
          >
            {/* Drawer Header */}
            <div className="p-4 border-b border-slate-100 flex items-center justify-between gap-3 bg-[#0B1F3A] text-white">
              <div className="flex items-center gap-3 min-w-0">
                {navbar.logo && (
                  <div className="bg-white p-1 rounded-xl shrink-0">
                    <img
                      src={urlFor(navbar.logo).width(100).url()}
                      alt={navbar.schoolName || 'School Logo'}
                      className="h-9 w-9 object-contain"
                    />
                  </div>
                )}
                <div className="leading-tight truncate">
                  <span className="block text-base font-bold truncate">
                    {navbar.schoolName}
                  </span>
                  {navbar.schoolTagline && (
                    <span className="block text-[10px] text-[#F59E0B] tracking-wider truncate uppercase">
                      {navbar.schoolTagline}
                    </span>
                  )}
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close navigation menu"
                className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white active:scale-90 transition-all shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Drawer Links */}
            <nav className="flex-1 overflow-y-auto px-3 py-4 flex flex-col gap-1.5">
              {navbar.navLinks?.map((link, index) => (
                <NavLink
                  key={link._key || index}
                  to={link.href || '/'}
                  end={link.href === '/'}
                  onClick={() => setIsOpen(false)}
                  style={{
                    transitionDelay: isOpen ? `${index * 45}ms` : '0ms',
                  }}
                  className={({ isActive }) => {
                    const showActive = isActive && link.href !== '/'
                    return `group flex items-center justify-between px-4 py-3 rounded-xl font-semibold transition-all duration-300 ${
                      isOpen
                        ? 'opacity-100 translate-x-0'
                        : 'opacity-0 -translate-x-4'
                    } ${
                      showActive
                        ? 'bg-orange-50 text-[#E8792A] border-l-4 border-[#E8792A]'
                        : 'text-[#1E293B] hover:bg-orange-50 hover:text-[#E8792A]'
                    }`
                  }}
                >
                  <span>{link.label}</span>
                  <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-[#E8792A] group-hover:translate-x-1 transition-all" />
                </NavLink>
              ))}
            </nav>

            {/* Drawer Footer CTA */}
            {navbar.ctaLabel && (
              <div className="p-4 border-t border-slate-100 bg-slate-50/80">
                <Link
                  to={navbar.ctaLink || '/contact'}
                  onClick={() => setIsOpen(false)}
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#E8792A] hover:bg-[#d3671e] text-white px-4 py-3 rounded-lg font-semibold shadow-md active:scale-[0.98] transition-all"
                >
                  <Send className="w-4 h-4" />
                  {navbar.ctaLabel}
                </Link>
              </div>
            )}
          </aside>
        </header>
      )}
    </>
  )
}