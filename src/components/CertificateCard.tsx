import {
  OFFICIAL_MINISTRY_NAME,
  OFFICIAL_SIGNER_NAME,
  OFFICIAL_SIGNER_TITLE,
  type SingleAward,
} from '../data/awards';
import {MinistrySeal} from './MinistrySeal';

interface CertificateCardProps {
  name: string;
  award: SingleAward;
  forecast: string;
  serial: string;
  stampCount: number;
  totalAwards: number;
}

function CornerFlourish({className}: {className: string}) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path d="M2 26V2H26" stroke="#B8860B" strokeWidth="2.2" />
      <path d="M7 21V7H21" stroke="#131A2E" strokeWidth="1.2" />
      <rect x="4" y="4" width="3" height="3" fill="#B8860B" />
    </svg>
  );
}

function MinistryCrest() {
  return (
    <svg
      width="56"
      height="46"
      viewBox="0 0 80 68"
      fill="none"
      aria-hidden="true"
      className="mx-auto h-9 w-auto sm:h-12"
    >
      <path
        d="M28 54C16 48 11 35 15 20"
        stroke="#B8860B"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path d="M16 42L9 40M13 33L7 29M15 24L10 18" stroke="#B8860B" strokeWidth="2" strokeLinecap="round" />
      <path
        d="M52 54C64 48 69 35 65 20"
        stroke="#B8860B"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path d="M64 42L71 40M67 33L73 29M65 24L70 18" stroke="#B8860B" strokeWidth="2" strokeLinecap="round" />
      <path
        d="M26 12H54V32C54 44 40 53 40 53C40 53 26 44 26 32V12Z"
        fill="#131A2E"
        stroke="#B8860B"
        strokeWidth="2.5"
      />
      <path
        d="M40 20L42.8 27L50.2 27.6L44.5 32.4L46.3 39.6L40 35.6L33.7 39.6L35.5 32.4L29.8 27.6L37.2 27L40 20Z"
        fill="#F0C74B"
      />
      <path d="M33 8H47" stroke="#B8860B" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="40" cy="4.5" r="2.2" fill="#B8860B" />
    </svg>
  );
}

function HandwrittenSignature() {
  return (
    <svg
      width="160"
      height="36"
      viewBox="0 0 210 52"
      fill="none"
      aria-hidden="true"
      className="h-6 sm:h-9 w-auto text-[#131A2E]"
    >
      <path
        d="M14 34C24 12 36 8 33 25C31 35 20 44 12 42M31 28C37 22 44 23 44 29C44 35 52 33 56 26C58 21 55 11 58 26C60 34 65 24 68 27C71 30 76 29 79 25M92 14C89 24 85 37 84 40M86 27C93 27 101 25 106 21M106 13C103 23 101 34 103 36C106 39 114 25 119 26C124 27 121 35 127 33C133 31 138 14 140 11C137 22 135 33 139 34C144 35 148 25 153 26C158 27 156 36 164 33C172 30 183 27 196 28"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CertificateCard({
  name,
  award,
  forecast,
  serial,
  stampCount,
  totalAwards,
}: CertificateCardProps) {
  const stampKey = `${award.id}-${stampCount}`;

  return (
    <article
      key={stampKey}
      className="animate-doc-thud relative w-full max-w-full rounded-xl bg-[#FDFBF4] p-1.5 sm:p-3 border-[2px] sm:border-[2.5px] border-[#131A2E] shadow-[5px_5px_0px_#131A2E] sm:shadow-[8px_8px_0px_#131A2E]"
      aria-label="Official Certificate from the Ministry of Single Affairs"
    >
      {/* Inner double engraved gold & navy border */}
      <div className="relative rounded-md border-[2px] sm:border-[2.5px] border-[#B8860B] p-1 sm:p-1.5">
        <div className="relative rounded-sm border border-[#131A2E]/85 px-3 py-3.5 sm:px-8 sm:py-7 text-center bg-[#FDFBF4]">
          {/* Ornate corner flourishes */}
          <CornerFlourish className="absolute top-1.5 left-1.5 h-4 w-4 sm:h-6 sm:w-6 sm:top-2.5 sm:left-2.5" />
          <CornerFlourish className="absolute top-1.5 right-1.5 h-4 w-4 sm:h-6 sm:w-6 sm:top-2.5 sm:right-2.5 rotate-90" />
          <CornerFlourish className="absolute bottom-1.5 right-1.5 h-4 w-4 sm:h-6 sm:w-6 sm:bottom-2.5 sm:right-2.5 rotate-180" />
          <CornerFlourish className="absolute bottom-1.5 left-1.5 h-4 w-4 sm:h-6 sm:w-6 sm:bottom-2.5 sm:left-2.5 -rotate-90" />

          {/* Ministry Crest */}
          <MinistryCrest />

          {/* Official Government Letterhead */}
          <p className="mt-1 font-mono text-[8.5px] sm:text-[10.5px] font-bold tracking-[0.18em] uppercase text-[#8A6508]">
            Official Sovereign Decree · 2026
          </p>

          <h2 className="mt-0.5 font-official text-[clamp(1.2rem,5.2vw,2.25rem)] font-extrabold leading-tight tracking-tight text-[#131A2E] text-balance">
            {OFFICIAL_MINISTRY_NAME}
          </h2>

          {/* Decorative gold divider */}
          <div className="mx-auto my-1.5 sm:my-3 flex items-center justify-center gap-2 max-w-[180px] sm:max-w-xs" aria-hidden="true">
            <span className="h-px flex-1 bg-[#B8860B]" />
            <span className="h-1.5 w-1.5 rotate-45 bg-[#B8860B]" />
            <span className="h-px flex-1 bg-[#B8860B]" />
          </div>

          <p className="font-mono text-[9.5px] sm:text-[11px] text-[#4C5266] tabular-nums">
            <span>File No. {serial}</span>
            <span className="mx-1.5" aria-hidden="true">·</span>
            <span>Record {stampCount} of {totalAwards}</span>
          </p>

          {/* Main Certificate Title */}
          <h3 className="mt-2 sm:mt-4 font-official text-[clamp(0.95rem,3.8vw,1.45rem)] font-bold text-[#131A2E]">
            Certificate of Single Survival
          </h3>

          {/* Recipient Name */}
          <div className="mt-1 sm:mt-3 inline-block max-w-full">
            <p className="font-official text-[clamp(1.35rem,5.6vw,2.25rem)] leading-tight font-extrabold text-[#131A2E] break-words px-2">
              {name}
            </p>
            <div className="mx-auto mt-0.5 h-[1.5px] sm:h-[2px] w-full bg-[#B8860B]" aria-hidden="true" />
          </div>

          {/* Exact Official Certification Body Text */}
          <p className="mt-2 sm:mt-4 font-official text-[clamp(0.74rem,3vw,1rem)] leading-[1.48] sm:leading-[1.68] text-[#1D243B] max-w-lg mx-auto text-balance">
            This certifies that <strong className="font-bold text-[#131A2E]">{name}</strong> survived all of 2026 without sharing fries, passwords or a phone charger. Their phone stayed loyal, mostly because only the network provider messaged it.
          </p>

          {/* Official Random Award Plaque */}
          <div className="mt-2.5 sm:mt-5 rounded-md border border-[#B8860B] bg-[#F5EFE0] px-2.5 py-2 sm:px-6 sm:py-3.5">
            <p className="font-mono text-[8.5px] sm:text-[10.5px] font-bold tracking-[0.16em] uppercase text-[#8A6508]">
              Official Title Conferred
            </p>
            <p className="mt-0.5 sm:mt-1 font-official text-[clamp(0.88rem,3.7vw,1.4rem)] font-bold leading-snug text-[#131A2E] text-balance">
              {award.title}
            </p>
          </div>

          {/* Random 2027 Bureau Forecast */}
          <div className="mt-2.5 sm:mt-4 max-w-md mx-auto">
            <p className="font-mono text-[8.5px] sm:text-[10.5px] font-bold tracking-[0.16em] uppercase text-[#4C5266]">
              Official 2027 Forecast
            </p>
            <p className="mt-0.5 sm:mt-1 font-official italic text-[clamp(0.76rem,3.1vw,1.08rem)] leading-snug sm:leading-relaxed text-[#252D47] text-balance">
              “{forecast}”
            </p>
          </div>

          {/* Signature + Stamping Gold Seal side-by-side even on 360px */}
          <div className="mt-3 sm:mt-6 pt-2.5 sm:pt-4 border-t border-[#D8CEB2] flex items-end justify-between gap-2 sm:gap-5">
            <div className="text-left min-w-0 flex-1">
              <HandwrittenSignature />
              <div className="mt-0.5 h-[1.5px] w-full max-w-[165px] sm:max-w-[210px] bg-[#131A2E]" aria-hidden="true" />
              <p className="mt-1 font-official text-[11px] sm:text-[15px] font-bold text-[#131A2E] leading-tight">
                {OFFICIAL_SIGNER_NAME}
              </p>
              <p className="text-[9.5px] sm:text-xs font-medium text-[#4C5266] leading-tight">
                {OFFICIAL_SIGNER_TITLE}
              </p>
            </div>

            <MinistrySeal stampKey={stampKey} />
          </div>
        </div>
      </div>
    </article>
  );
}
