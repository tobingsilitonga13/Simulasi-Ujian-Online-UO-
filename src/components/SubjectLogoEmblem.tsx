import React from 'react';
import { ModulSubjectId } from '../utils/modulAjarGenerator';

interface SubjectLogoEmblemProps {
  subjectId: ModulSubjectId;
  sizeClass?: string;
}

export const SubjectLogoEmblem: React.FC<SubjectLogoEmblemProps> = ({
  subjectId,
  sizeClass = 'w-10 h-10',
}) => {
  switch (subjectId) {
    case 'ipas':
      return (
        <div
          className={`${sizeClass} rounded-xl bg-gradient-to-br from-[#0EA5E9] via-[#0284C7] to-[#15803D] p-1.5 flex items-center justify-center shadow-sm ring-1 ring-white/40 shrink-0`}
          aria-hidden="true"
        >
          <svg viewBox="0 0 36 36" className="w-full h-full" fill="none">
            <circle cx="17" cy="19" r="11" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="1.8" />
            <path
              d="M11 15c2.2-1.8 5.2-1.5 6.8.5 1 1.2 3.2 1 4.2-.2.8-1 2.4-.7 3 .6-.2 4.5-3.4 8-8 8-4.5 0-8.1-3.3-8.1-7.8 0-.4.9-.2 2.1-1.1Z"
              fill="#22C55E"
            />
            <path
              d="M23 7c4.5-.8 7.5 2 6.8 6.5-4.3.7-7.2-1.8-6.8-6.5Z"
              fill="#FACC15"
              stroke="#FFFFFF"
              strokeWidth="1.4"
            />
            <circle cx="28" cy="26" r="4.5" fill="#FEF08A" stroke="#0B3B75" strokeWidth="1.5" />
            <path d="M31.2 29.2L34 32" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
          </svg>
        </div>
      );

    case 'matematika':
      return (
        <div
          className={`${sizeClass} rounded-xl bg-gradient-to-br from-[#1D4ED8] via-[#2563EB] to-[#EA580C] p-1.5 flex items-center justify-center shadow-sm ring-1 ring-white/40 shrink-0`}
          aria-hidden="true"
        >
          <svg viewBox="0 0 36 36" className="w-full h-full" fill="none">
            <polygon
              points="6,29 6,7 28,29"
              fill="#FACC15"
              stroke="#FFFFFF"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <polygon points="10.5,24.5 10.5,16 19,24.5" fill="#1E3A8A" />
            <rect
              x="20"
              y="6"
              width="10"
              height="10"
              rx="2.5"
              fill="#38BDF8"
              stroke="#FFFFFF"
              strokeWidth="1.6"
            />
            <path d="M25 8.5v5M22.5 11h5" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
            <circle cx="28" cy="21.5" r="4.2" fill="#F97316" stroke="#FFFFFF" strokeWidth="1.5" />
            <path d="M26 21.5h4" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        </div>
      );

    case 'bahasa-indonesia':
      return (
        <div
          className={`${sizeClass} rounded-xl bg-gradient-to-br from-[#9A3412] via-[#EA580C] to-[#0F766E] p-1.5 flex items-center justify-center shadow-sm ring-1 ring-white/40 shrink-0`}
          aria-hidden="true"
        >
          <svg viewBox="0 0 36 36" className="w-full h-full" fill="none">
            <path
              d="M5 10.5C9.5 8.5 14 9 18 12c4-3 8.5-3.5 13-1.5v16.5c-4.5-1.8-9-1.4-13 1.4-4-2.8-8.5-3.2-13-1.4V10.5Z"
              fill="#FFFBEB"
              stroke="#FFFFFF"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <path d="M18 12v16.2" stroke="#D97706" strokeWidth="1.8" />
            <path
              d="M8.5 14.5h6M8.5 18.5h6M21.5 14.5h6M21.5 18.5h6"
              stroke="#0F766E"
              strokeWidth="1.7"
              strokeLinecap="round"
            />
            <path
              d="M27 5l4 4-8.5 8.5-4.5 1 1-4.5L27 5Z"
              fill="#FACC15"
              stroke="#7C2D12"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      );

    case 'pancasila':
      return (
        <div
          className={`${sizeClass} rounded-xl bg-gradient-to-br from-[#B91C1C] via-[#DC2626] to-[#1E3A8A] p-1.5 flex items-center justify-center shadow-sm ring-1 ring-white/40 shrink-0`}
          aria-hidden="true"
        >
          <svg viewBox="0 0 36 36" className="w-full h-full" fill="none">
            <path
              d="M18 4L30 8.5v9c0 7.2-5.1 12.6-12 14.8C11.1 30.1 6 24.7 6 17.5v-9L18 4Z"
              fill="#DC2626"
              stroke="#FACC15"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <path
              d="M18 18.5h10.5v.2c0 5.5-4.1 9.8-10.5 11.7V18.5Z"
              fill="#FFFFFF"
              fillOpacity="0.92"
            />
            <polygon
              points="18,9.2 20.1,13.6 25,14.2 21.4,17.6 22.3,22.4 18,20.1 13.7,22.4 14.6,17.6 11,14.2 15.9,13.6"
              fill="#FACC15"
              stroke="#7F1D1D"
              strokeWidth="1.1"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      );

    case 'seni-budaya':
      return (
        <div
          className={`${sizeClass} rounded-xl bg-gradient-to-br from-[#7C3AED] via-[#DB2777] to-[#F59E0B] p-1.5 flex items-center justify-center shadow-sm ring-1 ring-white/40 shrink-0`}
          aria-hidden="true"
        >
          <svg viewBox="0 0 36 36" className="w-full h-full" fill="none">
            <path
              d="M18 6C10.8 6 5.5 11.2 5.5 18c0 5.6 4.1 10.5 9.8 10.5 2 0 3.2-1.1 3.2-2.6 0-1.3-.9-2.2-.9-3.3 0-1.6 1.3-2.5 3.1-2.5h3.5c3.5 0 6.3-2.6 6.3-6.1C30.5 9.5 25 6 18 6Z"
              fill="#FEF3C7"
              stroke="#FFFFFF"
              strokeWidth="1.8"
            />
            <circle cx="12.5" cy="14" r="2.2" fill="#EF4444" />
            <circle cx="17.5" cy="10.8" r="2.2" fill="#3B82F6" />
            <circle cx="23.2" cy="12.8" r="2.2" fill="#10B981" />
            <circle cx="11" cy="20.2" r="2.2" fill="#8B5CF6" />
            <path
              d="M23 29.5L31 19"
              stroke="#FACC15"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
            <circle cx="21.5" cy="31" r="2" fill="#DB2777" />
          </svg>
        </div>
      );

    case 'pjok':
      return (
        <div
          className={`${sizeClass} rounded-xl bg-gradient-to-br from-[#047857] via-[#10B981] to-[#EA580C] p-1.5 flex items-center justify-center shadow-sm ring-1 ring-white/40 shrink-0`}
          aria-hidden="true"
        >
          <svg viewBox="0 0 36 36" className="w-full h-full" fill="none">
            <circle cx="17.5" cy="18.5" r="11" fill="#FFFFFF" stroke="#FACC15" strokeWidth="2" />
            <polygon points="17.5,12.8 21.5,15.7 20,20.3 15,20.3 13.5,15.7" fill="#0F172A" />
            <path
              d="M17.5 12.8V7.8M21.5 15.7l4.8-1.6M20 20.3l3.1 4.1M15 20.3l-3.1 4.1M13.5 15.7l-4.8-1.6"
              stroke="#0F172A"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            <circle cx="28" cy="9" r="4.5" fill="#F97316" stroke="#FFFFFF" strokeWidth="1.5" />
            <path d="M26 9l1.5 1.5L30.5 7.5" stroke="#FFFFFF" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      );
  }
};
