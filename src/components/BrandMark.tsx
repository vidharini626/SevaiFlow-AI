import React, { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  FileEdit,
  Landmark,
} from 'lucide-react';
import type { ApplicationStatus } from '../types';
import { useApp } from '../context/AppContext';

export function BrandMark({ className = 'w-8 h-8' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="36" height="36" rx="8" fill="#0F2540" />
      <path
        d="M9 14.5L18 9L27 14.5"
        stroke="#FFFFFF"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12 17V24.5M18 17V24.5M24 17V24.5"
        stroke="#5EEAD4"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M9.5 26.5H26.5"
        stroke="#FFFFFF"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

interface CivicImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function CivicImage({
  src,
  alt,
  className = '',
  fallbackTitle,
}: CivicImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#EFECE4] text-[#334E6F] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Landmark className="w-8 h-8 mb-2 text-[#0F766E]" />
        <span className="text-sm font-medium">{fallbackTitle || alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

export function StatusLabel({ status }: { status: ApplicationStatus }) {
  const { t } = useApp();
  const label = t.statuses[status];

  const config: Record<
    ApplicationStatus,
    { icon: React.ReactNode; textClass: string }
  > = {
    Draft: {
      icon: <FileEdit className="w-3.5 h-3.5 shrink-0 text-[#5B6F87]" />,
      textClass: 'text-[#334E6F]',
    },
    'Submitted (Demo)': {
      icon: <CheckCircle2 className="w-3.5 h-3.5 shrink-0 text-[#1D4ED8]" />,
      textClass: 'text-[#1E3A8A]',
    },
    'Under Review (Demo)': {
      icon: <Clock className="w-3.5 h-3.5 shrink-0 text-[#0F766E]" />,
      textClass: 'text-[#0F766E]',
    },
    'More Information Required (Demo)': {
      icon: <AlertCircle className="w-3.5 h-3.5 shrink-0 text-[#B45309]" />,
      textClass: 'text-[#92400E]',
    },
  };

  const style = config[status];

  return (
    <span
      className={`inline-flex items-center gap-1.5 text-sm font-medium whitespace-nowrap ${style.textClass}`}
    >
      {style.icon}
      <span>{label}</span>
    </span>
  );
}

export function formatShortDate(iso: string, lang: string): string {
  try {
    const date = new Date(iso);
    const locale = lang === 'ta' ? 'ta-IN' : lang === 'hi' ? 'hi-IN' : 'en-IN';
    return new Intl.DateTimeFormat(locale, {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    }).format(date);
  } catch {
    return iso.slice(0, 10);
  }
}
