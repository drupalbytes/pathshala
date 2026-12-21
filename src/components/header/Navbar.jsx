import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Send, ChevronRight, Menu, X } from 'lucide-react'
import { client, urlFor } from '../../sanityClient'

function Navbar() {
  const [navData, setNavData] = useState(null)
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    client
      .fetch(`*[_type == "navbar"][0]`)
      .then((res) => setNavData(res))
      .catch(console.error)
  }, [])

  // Jab drawer open ho to background page scroll lock kar dein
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

  if (!navData) return null

  return (
    <header className="bg-white border-b border-slate-200/80 shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3">
        <div className="flex justify-between items-center gap-4">
          {/* Logo & School Name */}
          <Link to="/" className="flex items-center gap-3 shrink-0 group">
            {navData.logo && (
              <img
                src={urlFor(navData.logo).width(120).url()}
                alt={navData.schoolName || 'School Logo'}
                className="h-11 w-11 sm:h-12 sm:w-12 object-contain transition-transform duration-300 group-hover:scale-105"
              />
            )}
            <div className="leading-tight">
              <span className="block text-base sm:text-xl font-extrabold text-[#0B1F3A]">
                {navData.schoolName}
              </span>
              {navData.schoolTagline && (
                <span className="block text-[11px] sm:text-xs font-medium text-slate-500 tracking-wide uppercase">
                  {navData.schoolTagline}
                </span>
              )}
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-5 xl:gap-6 text-sm xl:text-[15px] font-semibold">
            {navData.navLinks?.map((link, index) => (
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

            {navData.ctaLabel && (
              <Link
                to={navData.ctaLink || '/contact'}
                className="inline-flex items-center gap-2 bg-[#E8792A] hover:bg-[#d3671e] text-white px-5 py-2.5 rounded-lg font-semibold shadow-sm hover:shadow-md active:scale-[0.98] transition-all whitespace-nowrap"
              >
                <Send className="w-4 h-4" />
                {navData.ctaLabel}
              </Link>
            )}
          </nav>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => setIsOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={isOpen}
            className="lg:hidden p-2.5 rounded-xl text-[#0B1F3A] bg-slate-100/80 hover:bg-orange-50 hover:text-[#E8792A] active:scale-95 transition-all"
          >
            <Menu className="w-6 h-6" />
          </button>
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
            {navData.logo && (
              <div className="bg-white p-1 rounded-xl shrink-0">
                <img
                  src={urlFor(navData.logo).width(100).url()}
                  alt={navData.schoolName || 'School Logo'}
                  className="h-9 w-9 object-contain"
                />
              </div>
            )}
            <div className="leading-tight truncate">
              <span className="block text-base font-bold truncate">
                {navData.schoolName}
              </span>
              {navData.schoolTagline && (
                <span className="block text-[10px] text-[#F59E0B] tracking-wider truncate uppercase">
                  {navData.schoolTagline}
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

        {/* Drawer Links with Active Highlight (except Home) & Stagger Animation */}
        <nav className="flex-1 overflow-y-auto px-3 py-4 flex flex-col gap-1.5">
          {navData.navLinks?.map((link, index) => (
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
        {navData.ctaLabel && (
          <div className="p-4 border-t border-slate-100 bg-slate-50/80">
            <Link
              to={navData.ctaLink || '/contact'}
              onClick={() => setIsOpen(false)}
              className="w-full inline-flex items-center justify-center gap-2 bg-[#E8792A] hover:bg-[#d3671e] text-white px-4 py-3 rounded-lg font-semibold shadow-md active:scale-[0.98] transition-all"
            >
              <Send className="w-4 h-4" />
              {navData.ctaLabel}
            </Link>
          </div>
        )}
      </aside>
    </header>
  )
}

export default Navbar