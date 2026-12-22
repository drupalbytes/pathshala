import { useEffect, useState } from 'react'
import { MapPin, Phone, Mail, Clock, Heart } from 'lucide-react'
import { client, urlFor } from '../../sanityClient'

const socialHoverClasses = {
  whatsapp: 'hover:bg-[#25D366]', // Green
  instagram: 'hover:bg-gradient-to-tr hover:from-[#F58529] hover:via-[#DD2A7B] hover:to-[#8134AF]', // Pink / Instagram gradient
  facebook: 'hover:bg-[#1877F2]', // Blue
  youtube: 'hover:bg-[#FF0000]', // Red
}

function SocialIcon({ platform }) {
  switch (platform) {
    case 'whatsapp':
      return (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.47 0 .11 5.36.11 11.95c0 2.1.55 4.15 1.6 5.96L0 24l6.26-1.64a11.9 11.9 0 0 0 5.8 1.48h.01c6.58 0 11.94-5.36 11.94-11.95 0-3.19-1.24-6.19-3.49-8.41ZM12.06 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.71.97.99-3.62-.23-.37a9.84 9.84 0 0 1-1.51-5.24c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 7 2.9a9.83 9.83 0 0 1 2.9 7c0 5.45-4.44 9.84-9.94 9.84Zm5.43-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.48-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z" />
        </svg>
      )
    case 'instagram':
      return (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.22.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.05.41 2.22.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.22-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.05.36-2.22.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.22-.41a3.7 3.7 0 0 1-1.38-.9 3.7 3.7 0 0 1-.9-1.38c-.16-.42-.36-1.05-.41-2.22-.06-1.27-.07-1.65-.07-4.85s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.22.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.05-.36 2.22-.41 1.27-.06 1.65-.07 4.85-.07ZM12 0C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63a5.88 5.88 0 0 0-2.13 1.38A5.88 5.88 0 0 0 .63 4.14C.33 4.9.13 5.78.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.26 2.15.56 2.91.31.79.72 1.46 1.38 2.13a5.88 5.88 0 0 0 2.13 1.38c.76.3 1.64.5 2.91.56 1.28.06 1.69.07 4.95.07s3.67-.01 4.95-.07c1.27-.06 2.15-.26 2.91-.56a5.88 5.88 0 0 0 2.13-1.38 5.88 5.88 0 0 0 1.38-2.13c.3-.76.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.26-2.15-.56-2.91a5.88 5.88 0 0 0-1.38-2.13A5.88 5.88 0 0 0 19.86.63c-.76-.3-1.64-.5-2.91-.56C15.67.01 15.26 0 12 0Zm0 5.84A6.16 6.16 0 1 0 18.16 12 6.16 6.16 0 0 0 12 5.84Zm0 10.16A4 4 0 1 1 16 12a4 4 0 0 1-4 4Zm6.4-11.84a1.44 1.44 0 1 0 1.44 1.44 1.44 1.44 0 0 0-1.44-1.44Z" />
        </svg>
      )
    case 'facebook':
      return (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M24 12.07C24 5.41 18.63 0 12 0S0 5.4 0 12.07c0 6.02 4.39 11.02 10.13 11.93v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.69 4.53-4.69 1.31 0 2.68.24 2.68.24v2.97h-1.51c-1.49 0-1.95.93-1.95 1.89v2.26h3.32l-.53 3.49h-2.79V24C19.61 23.09 24 18.1 24 12.07Z" />
        </svg>
      )
    case 'youtube':
      return (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M23.5 6.2a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.51A3.02 3.02 0 0 0 .5 6.2C0 8.08 0 12 0 12s0 3.92.5 5.8a3.02 3.02 0 0 0 2.12 2.14c1.88.51 9.38.51 9.38.51s7.5 0 9.38-.51a3.02 3.02 0 0 0 2.12-2.14C24 15.92 24 12 24 12s0-3.92-.5-5.8ZM9.6 15.57V8.43L15.82 12 9.6 15.57Z" />
        </svg>
      )
    default:
      return null
  }
}

function Footer() {
  const [data, setData] = useState(null)

  useEffect(() => {
    client
      .fetch(`*[_type == "footer"][0]`)
      .then((res) => setData(res))
      .catch(console.error)
  }, [])

  if (!data) return null

  const { footerTop, footerBottom } = data
  const schoolInfo = footerTop?.schoolInfo
  const quickLinks = footerTop?.quickLinks
  const academics = footerTop?.academics
  const contactUs = footerTop?.contactUs

  return (
    <footer className="bg-[#0B1D3A] text-slate-300 border-t-4 border-orange-500">
      {/* PART 1: FOOTER TOP (4 Columns) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Column 1: School Info & Social Links */}
          <div className="space-y-4">
            <a href="/" className="flex items-center gap-3">
              {schoolInfo?.logo && (
                <div className="bg-white p-1 rounded-full shrink-0">
                  <img
                    src={urlFor(schoolInfo.logo).width(120).url()}
                    alt={schoolInfo.schoolName || 'School Logo'}
                    className="h-10 w-10 object-contain"
                  />
                </div>
              )}
              <div className="leading-tight">
                {schoolInfo?.schoolName && (
                  <span className="block text-xl font-extrabold text-white tracking-wide">
                    {schoolInfo.schoolName}
                  </span>
                )}
                {schoolInfo?.schoolTagline && (
                  <span className="block text-[11px] font-semibold text-amber-400 tracking-wider mt-0.5">
                    {schoolInfo.schoolTagline}
                  </span>
                )}
              </div>
            </a>

            <div className="text-sm text-slate-300/90 space-y-1">
              {schoolInfo?.udiseCode && <p>U-DISE Code: {schoolInfo.udiseCode}</p>}
              {schoolInfo?.regNo && <p>Reg. No.: {schoolInfo.regNo}</p>}
            </div>

            {schoolInfo?.socialLinks?.length > 0 && (
              <div className="flex items-center gap-3 pt-2">
                {schoolInfo.socialLinks.map((item, index) => (
                  <a
                    key={item._key || index}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.platform}
                    className={`w-9 h-9 rounded-full bg-white/10 text-white flex items-center justify-center transition-all duration-300 hover:scale-110 ${
                      socialHoverClasses[item.platform] || 'hover:bg-orange-500'
                    }`}
                  >
                    <SocialIcon platform={item.platform} />
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Column 2: Quick Links */}
          <div>
            {quickLinks?.heading && (
              <h3 className="text-white font-semibold text-base mb-4">
                {quickLinks.heading}
              </h3>
            )}
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
              {quickLinks?.links?.map((link, index) => (
                <li key={link._key || index}>
                  <a
                    href={link.href || '#'}
                    className="hover:text-amber-400 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Academics */}
          <div>
            {academics?.heading && (
              <h3 className="text-white font-semibold text-base mb-4">
                {academics.heading}
              </h3>
            )}
            <ul className="space-y-2.5 text-sm">
              {academics?.links?.map((link, index) => (
                <li key={link._key || index}>
                  <a
                    href={link.href || '#'}
                    className="hover:text-amber-400 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Us */}
          <div>
            {contactUs?.heading && (
              <h3 className="text-white font-semibold text-base mb-4">
                {contactUs.heading}
              </h3>
            )}
            <ul className="space-y-3 text-sm">
              {contactUs?.address && (
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                  <span className="whitespace-pre-line leading-relaxed">
                    {contactUs.address}
                  </span>
                </li>
              )}
              {contactUs?.phone && (
                <li className="flex items-start gap-2.5">
                  <Phone className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                  <div className="flex flex-wrap gap-x-1.5 gap-y-1">
                    {contactUs.phone
                      .split(/[,/]+/)
                      .map((num) => num.trim())
                      .filter(Boolean)
                      .map((num, index, arr) => (
                        <span key={num} className="inline-flex items-center">
                          <a
                            href={`tel:${num.replace(/\s+/g, '')}`}
                            className="hover:text-amber-400 transition-colors whitespace-nowrap"
                          >
                            {num}
                          </a>
                          {index < arr.length - 1 && <span>,</span>}
                        </span>
                      ))}
                  </div>
                </li>
              )}
              {contactUs?.email && (
                <li className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-slate-400 shrink-0" />
                  <a
                    href={`mailto:${contactUs.email}`}
                    className="hover:text-amber-400 transition-colors break-all"
                  >
                    {contactUs.email}
                  </a>
                </li>
              )}
              {contactUs?.timings && (
                <li className="flex items-center gap-2.5">
                  <Clock className="w-4 h-4 text-slate-400 shrink-0" />
                  <span>{contactUs.timings}</span>
                </li>
              )}
            </ul>
          </div>
        </div>
      </div>

      {/* PART 2: FOOTER BOTTOM */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 text-center text-xs sm:text-sm text-slate-400">
          <p className="flex flex-wrap items-center justify-center gap-1.5">
            {footerBottom?.copyrightText && (
              <span>{footerBottom.copyrightText}</span>
            )}
            {footerBottom?.copyrightText && (
              <span className="hidden sm:inline">|</span>
            )}
            <span className="inline-flex items-center gap-1">
              Developed with
              <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500 inline-block" />
              by{' '}
              <a
                href="https://smithranjan.com"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-amber-400 hover:text-amber-300 hover:underline transition-colors"
              >
                smithranjan
              </a>
            </span>
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer