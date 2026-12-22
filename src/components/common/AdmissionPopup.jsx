import React, { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  X,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  GraduationCap,
} from 'lucide-react'

const POPUP_STORAGE_KEY = 'pathshala_admission_popup_seen'

export default function AdmissionPopup({
  imageUrl = '',
  admissionsLink = '/admissions',
  duration = 5000, // 5 seconds
}) {
  const [isOpen, setIsOpen] = useState(() => {
    if (typeof window === 'undefined') return false
    try {
      return !sessionStorage.getItem(POPUP_STORAGE_KEY)
    } catch {
      return true
    }
  })
  const [isPaused, setIsPaused] = useState(false)

  const handleClose = useCallback(() => {
    setIsOpen(false)
    try {
      sessionStorage.setItem(POPUP_STORAGE_KEY, 'true')
    } catch {
      // Ignore storage errors (e.g., restricted browsing mode)
    }
  }, [])

  useEffect(() => {
    if (!isOpen || isPaused) return

    const timer = setTimeout(() => {
      handleClose()
    }, duration)

    return () => clearTimeout(timer)
  }, [isOpen, isPaused, duration, handleClose])

  useEffect(() => {
    if (!isOpen) return
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') handleClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, handleClose])

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#071526]/70 backdrop-blur-md"
      onClick={handleClose}
      role="dialog"
      aria-modal="true"
      aria-label="Admissions Open 2026–27"
    >
      <style>{`
        @keyframes popup-scale-in {
          from {
            opacity: 0;
            transform: scale(0.94) translateY(18px);
          }
          to {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }
        @keyframes shrink-bar {
          from { width: 100%; }
          to { width: 0%; }
        }
        @keyframes float-kid {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-6px); }
        }
        .animate-popup-scale-in {
          animation: popup-scale-in 0.35s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .animate-shrink-bar {
          animation: shrink-bar linear forwards;
        }
        .animate-float-kid {
          animation: float-kid 3.2s ease-in-out infinite;
        }
      `}</style>

      {/* Modern Split Popup Card */}
      <div
        onClick={(e) => e.stopPropagation()}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        className="animate-popup-scale-in relative w-full max-w-2xl rounded-3xl bg-white dark:bg-[#1E293B] shadow-[0_25px_70px_-15px_rgba(11,31,58,0.45)] border border-slate-200/80 dark:border-slate-700 overflow-hidden"
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close popup"
          className="absolute top-3.5 right-3.5 z-20 w-8 h-8 rounded-full bg-slate-100/90 dark:bg-slate-800/90 hover:bg-[#E8792A] text-[#0B1F3A] dark:text-slate-200 hover:text-white flex items-center justify-center transition-all duration-200 cursor-pointer shadow-sm"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12">
          {/* Left Visual Panel (Dark Navy Gradient + Ambient Glow) */}
          <div className="md:col-span-5 relative bg-gradient-to-br from-[#0B1F3A] via-[#122C50] to-[#08172C] p-6 flex flex-col items-center justify-between overflow-hidden min-h-[210px] md:min-h-full">
            {/* Subtle Dotted Background */}
            <div
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                  'radial-gradient(rgba(245,158,11,0.8) 1.2px, transparent 1.2px)',
                backgroundSize: '18px 18px',
              }}
            />
            {/* Ambient Orange Glow */}
            <div className="absolute -bottom-10 -left-10 w-40 h-40 rounded-full bg-[#E8792A]/35 blur-3xl" />
            <div className="absolute -top-8 -right-8 w-32 h-32 rounded-full bg-[#F59E0B]/20 blur-2xl" />

            {/* Top Floating Pill */}
            <div className="relative z-10 self-start inline-flex items-center gap-1.5 bg-white/10 backdrop-blur-md border border-white/15 text-[#FBBF24] text-[11px] font-semibold px-3 py-1 rounded-full">
              <Sparkles className="w-3.5 h-3.5" />
              Session 2026–27
            </div>

            {/* Child Illustration or Custom Photo */}
            <div className="relative z-10 my-3 animate-float-kid">
              {imageUrl ? (
                <img
                  src={imageUrl}
                  alt="Happy Pathshala student"
                  className="h-40 md:h-44 w-auto object-contain drop-shadow-[0_12px_20px_rgba(0,0,0,0.35)]"
                />
              ) : (
                <div className="relative">
                  <div className="absolute inset-0 bg-[#E8792A]/25 rounded-full blur-2xl scale-90" />
                  <svg
                    viewBox="0 0 180 150"
                    className="relative h-36 md:h-40 w-auto drop-shadow-lg"
                    aria-hidden="true"
                  >
                    {/* Backpack */}
                    <rect x="60" y="90" width="60" height="52" rx="16" fill="#E8792A" />
                    <rect x="68" y="98" width="44" height="22" rx="8" fill="#F59E0B" />
                    {/* Uniform */}
                    <path
                      d="M52 150 C52 112, 66 96, 90 96 C114 96, 128 112, 128 150 Z"
                      fill="#1E3A5F"
                    />
                    <path d="M77 96 L90 116 L103 96 Z" fill="#FFFFFF" />
                    <path d="M87 104 L90 124 L93 104 Z" fill="#E8792A" />
                    {/* Neck & Ears */}
                    <rect x="82" y="84" width="16" height="14" rx="6" fill="#F4C29F" />
                    <circle cx="56" cy="58" r="8" fill="#F4C29F" />
                    <circle cx="124" cy="58" r="8" fill="#F4C29F" />
                    {/* Head */}
                    <circle cx="90" cy="56" r="34" fill="#F8CAA8" />
                    {/* Hair */}
                    <path
                      d="M55 54 C54 24, 126 24, 125 54 C118 38, 98 34, 88 38 C76 32, 62 40, 55 54 Z"
                      fill="#1E293B"
                    />
                    {/* Eyes */}
                    <circle cx="77" cy="56" r="4" fill="#0B1F3A" />
                    <circle cx="103" cy="56" r="4" fill="#0B1F3A" />
                    <circle cx="78.5" cy="54.5" r="1.4" fill="#FFFFFF" />
                    <circle cx="104.5" cy="54.5" r="1.4" fill="#FFFFFF" />
                    {/* Cheeks */}
                    <ellipse cx="68" cy="66" rx="5" ry="3" fill="#F87171" opacity="0.4" />
                    <ellipse cx="112" cy="66" rx="5" ry="3" fill="#F87171" opacity="0.4" />
                    {/* Smile */}
                    <path
                      d="M78 68 Q90 80 102 68"
                      fill="none"
                      stroke="#0B1F3A"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                    {/* Graduation Cap */}
                    <polygon points="90,8 130,22 90,34 50,22" fill="#E8792A" />
                    <line x1="126" y1="23" x2="126" y2="42" stroke="#FBBF24" strokeWidth="2.5" />
                    <circle cx="126" cy="44" r="3.5" fill="#FBBF24" />
                    {/* Book */}
                    <rect
                      x="42"
                      y="116"
                      width="28"
                      height="21"
                      rx="3"
                      fill="#FFFFFF"
                      stroke="#F59E0B"
                      strokeWidth="2.5"
                    />
                    <line x1="56" y1="116" x2="56" y2="137" stroke="#E8792A" strokeWidth="2" />
                  </svg>
                </div>
              )}
            </div>

            {/* Bottom Glass Badge */}
            <div className="relative z-10 inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/15 rounded-xl px-3 py-1.5 text-[11px] font-medium text-white/95">
              <GraduationCap className="w-4 h-4 text-[#FBBF24]" />
              Classes 1 to 6 • Limited Seats
            </div>
          </div>

          {/* Right Content Panel */}
          <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-center">
            {/* Live Indicator */}
            <div className="inline-flex items-center gap-2 self-start bg-orange-50 dark:bg-[#E8792A]/15 text-[#E8792A] text-xs font-bold px-3 py-1 rounded-full mb-3">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#E8792A] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#E8792A]" />
              </span>
              Now Enrolling
            </div>

            <h2 className="text-2xl sm:text-[26px] font-extrabold text-[#0B1F3A] dark:text-white tracking-tight leading-tight">
              Admissions Test Open
            </h2>

            <p className="text-sm text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
              Give your child a strong foundation at Pathshala Prep. Public School with joyful, activity-based learning.
            </p>

            {/* Quick Highlights */}
            <ul className="mt-4 space-y-2 text-xs sm:text-sm text-slate-700 dark:text-slate-200 font-medium">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                NEP 2020 Aligned Curriculum
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                Smart Classrooms & Activity Labs
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                Safe, Caring & Disciplined Campus
              </li>
            </ul>

            {/* CTA Buttons */}
            <div className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
              <Link
                to={admissionsLink}
                onClick={handleClose}
                className="group flex-1 inline-flex items-center justify-center gap-2 bg-[#E8792A] hover:bg-[#d3671e] text-white font-semibold text-sm px-5 py-3 rounded-xl shadow-md shadow-orange-500/20 hover:shadow-lg transition-all"
              >
                Apply Now
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>

              <button
                type="button"
                onClick={handleClose}
                className="px-4 py-3 rounded-xl text-sm font-semibold text-slate-500 dark:text-slate-300 hover:text-[#0B1F3A] dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-700/60 transition-colors cursor-pointer"
              >
                Later
              </button>
            </div>
          </div>
        </div>

        {/* 5-Second Auto-Close Progress Bar (Hover par pause hoga) */}
        <div className="h-1 w-full bg-slate-100 dark:bg-slate-700 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-[#0B1F3A] via-[#E8792A] to-[#F59E0B] animate-shrink-bar"
            style={{
              animationDuration: `${duration}ms`,
              animationPlayState: isPaused ? 'paused' : 'running',
            }}
          />
        </div>
      </div>
    </div>
  )
}