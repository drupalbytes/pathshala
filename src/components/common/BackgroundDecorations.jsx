import React from 'react'

export default function BackgroundDecorations() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
    >
      <style>{`
        @keyframes float-slow {
          0%, 100% {
            transform: translate3d(0, 0, 0) scale(1);
          }
          50% {
            transform: translate3d(18px, -24px, 0) scale(1.06);
          }
        }
        @keyframes float-reverse {
          0%, 100% {
            transform: translate3d(0, 0, 0) scale(1);
          }
          50% {
            transform: translate3d(-20px, 22px, 0) scale(1.05);
          }
        }
        .blob-float-1 {
          animation: float-slow 12s ease-in-out infinite;
        }
        .blob-float-2 {
          animation: float-reverse 15s ease-in-out infinite;
        }
        .blob-float-3 {
          animation: float-slow 18s ease-in-out infinite;
        }
      `}</style>

      {/* Top-Left Soft Orange Spotted Circle */}
      <div className="blob-float-1 absolute -top-24 -left-24 w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-[#E8792A]/10 blur-3xl" />

      {/* Top-Right Soft Navy Spotted Circle */}
      <div className="blob-float-2 absolute top-[18%] -right-28 w-80 h-80 sm:w-[420px] sm:h-[420px] rounded-full bg-[#0B1F3A]/8 blur-3xl" />

      {/* Middle-Left Soft Amber Dotted Circle Pattern */}
      <div
        className="blob-float-3 hidden sm:block absolute top-[45%] -left-16 w-64 h-64 rounded-full opacity-25"
        style={{
          backgroundImage:
            'radial-gradient(#E8792A 2px, transparent 2px)',
          backgroundSize: '18px 18px',
        }}
      />

      {/* Bottom-Right Soft Orange Glow */}
      <div className="blob-float-1 absolute -bottom-24 right-[8%] w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-[#F59E0B]/10 blur-3xl" />

      {/* Bottom-Left Subtle Dotted Accent */}
      <div
        className="blob-float-2 hidden md:block absolute bottom-[12%] left-[12%] w-48 h-48 rounded-full opacity-20"
        style={{
          backgroundImage:
            'radial-gradient(#0B1F3A 2px, transparent 2px)',
          backgroundSize: '16px 16px',
        }}
      />
    </div>
  )
}