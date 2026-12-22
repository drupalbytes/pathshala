import React from 'react'
import {
  Check,
  FileText,
  Download,
  Trophy,
  Home,
  ClipboardCheck,
  CalendarDays,
  Award,
} from 'lucide-react'

const defaultDocuments = [
  'Date of Birth Certificate (Issued by Municipal Corp. | 01.04.2014 to 31.03.2016)',
  'Aadhaar Card (Student & Parents)',
  'PAN Card (Father & Mother)',
  'Caste Certificate (if applicable)',
  'Income Certificate',
  'Domicile Certificate',
  'Passport Size Photographs (4 Copies)',
  'Transfer Certificate (TC, if applicable)',
  'Proof of Residence (Electricity bill, Aadhaar, etc.)',
]

const highlights = [
  {
    Icon: Trophy,
    title: 'Proven RK Mission Results',
    desc: 'Leading selections in Purulia & Narendrapur',
    bg: 'bg-[#FFF6E9]',
    color: 'text-[#E8792A]',
  },
  {
    Icon: Home,
    title: 'Fully Residential Discipline',
    desc: 'Structured daily routine & caring environment',
    bg: 'bg-[#EEF2F6]',
    color: 'text-[#0B1F3A]',
  },
  {
    Icon: ClipboardCheck,
    title: 'Weekly Entrance-Pattern Tests',
    desc: 'Regular mock tests & personal mentoring',
    bg: 'bg-[#ECFDF5]',
    color: 'text-[#047857]',
  },
]

export function WhyParentsChoose() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 mt-8 sm:mt-10">
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-5 sm:p-7">
        <h3 className="text-base sm:text-lg font-extrabold text-[#0B1F3A] mb-5">
          Why Parents Choose Pathshala
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {highlights.map(({ Icon, title, desc, bg, color }) => (
            <div
              key={title}
              className="flex items-start gap-3.5 rounded-xl border border-slate-100 bg-slate-50/60 p-4"
            >
              <div
                className={`w-10 h-10 rounded-xl ${bg} ${color} flex items-center justify-center shrink-0`}
              >
                <Icon className="w-5 h-5" strokeWidth={2} />
              </div>
              <div>
                <h4 className="text-sm font-bold text-[#0B1F3A] leading-snug">
                  {title}
                </h4>
                <p className="text-xs sm:text-sm text-slate-500 mt-0.5">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function RequiredDocuments({
  heading = 'Required Documents',
  documents = [],
}) {
  const displayDocuments = documents.length > 0 ? documents : defaultDocuments

  return (
    <div className="flex flex-col gap-5 sm:gap-6">
      {/* 1. Required Documents Card */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-5 sm:p-7">
        <div className="flex items-center gap-3 mb-5">
          <div className="w-10 h-10 rounded-xl bg-[#ECFDF5] text-[#047857] flex items-center justify-center shrink-0">
            <FileText className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-extrabold text-[#0B1F3A]">
              {heading}
            </h2>
            <p className="text-xs text-slate-500">
              Please keep photocopies ready for verification
            </p>
          </div>
        </div>

        <ul className="space-y-2.5">
          {displayDocuments.map((doc, index) => (
            <li
              key={`${doc}-${index}`}
              className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50/70 px-3.5 py-2.5 text-xs sm:text-sm text-slate-700"
            >
              <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5">
                <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
              </span>
              <span className="font-medium leading-snug">{doc}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* 2. Quick PDF Download Card */}
      <div className="bg-gradient-to-br from-[#0B1F3A] to-[#132f55] rounded-2xl p-5 sm:p-6 text-white shadow-sm">
        <h3 className="text-sm sm:text-base font-extrabold">
          Prefer Offline Registration?
        </h3>
        <p className="text-xs sm:text-sm text-slate-300 mt-1 mb-4">
          Download the official admission form, fill it out, and submit it at the school office.
        </p>
        <a
          href="/Pathshala-Registration-Form.pdf"
          download="Pathshala-Registration-Form.pdf"
          className="group inline-flex items-center justify-center gap-2 w-full sm:w-auto bg-[#E8792A] hover:bg-[#d3671e] text-white text-xs sm:text-sm font-semibold px-5 py-2.5 rounded-xl shadow-md transition-all"
        >
          <Download className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-y-0.5" />
          Download Registration Form (PDF)
        </a>
      </div>

      {/* 3. Pathshala Entrance Test & RK Mission Results (2-Column Strip) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Pathshala Important Dates */}
        <div className="bg-[#FFF9F0] border border-amber-200/80 rounded-2xl p-4 sm:p-5 shadow-xs">
          <div className="flex items-center gap-2.5 mb-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#E8792A]/15 text-[#E8792A] flex items-center justify-center shrink-0">
              <CalendarDays className="w-4 h-4" />
            </div>
            <h3 className="text-xs sm:text-sm font-extrabold text-[#0B1F3A]">
              Pathshala Entrance Test
            </h3>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            <span className="font-bold text-[#0B1F3A]">Form Open:</span> 01 Dec 2026 – 15 Feb 2027
          </p>
          <p className="text-xs text-slate-600 mt-1 leading-relaxed">
            <span className="font-bold text-[#E8792A]">Test Date:</span> 21 Feb 2027 (Sunday)
          </p>
        </div>

        {/* RK Mission 2026–27 Results */}
        <div className="bg-[#ECFDF5] border border-emerald-200/80 rounded-2xl p-4 sm:p-5 shadow-xs">
          <div className="flex items-center gap-2.5 mb-2.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-600/15 text-emerald-700 flex items-center justify-center shrink-0">
              <Award className="w-4 h-4" />
            </div>
            <h3 className="text-xs sm:text-sm font-extrabold text-[#0B1F3A]">
              RK Mission 2026–27
            </h3>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            <span className="font-bold text-[#0B1F3A]">Purulia:</span> 4 Selected
          </p>
          <p className="text-xs text-slate-600 mt-1 leading-relaxed">
            <span className="font-bold text-emerald-700">Narendrapur:</span> 6 Selected
          </p>
        </div>
      </div>
    </div>
  )
}