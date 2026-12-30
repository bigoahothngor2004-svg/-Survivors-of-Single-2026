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
      width="28"
      height="28"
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
      width="68"
      height="58"
      viewBox="0 0 80 68"
      fill="none"
      aria-hidden="true"
      className="mx-auto"
    >
      {/* Left laurel branch */}
      <path
        d="M28 54C16 48 11 35 15 20"
        stroke="#B8860B"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path d="M16 42L9 40M13 33L7 29M15 24L10 18" stroke="#B8860B" strokeWidth="2" strokeLinecap="round" />
      {/* Right laurel branch */}
      <path
        d="M52 54C64 48 69 35 65 20"
        stroke="#B8860B"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path d="M64 42L71 40M67 33L73 29M65 24L70 18" stroke="#B8860B" strokeWidth="2" strokeLinecap="round" />
      {/* Center sovereign shield */}
      <path
        d="M26 12H54V32C54 44 40 53 40 53C40 53 26 44 26 32V12Z"
        fill="#131A2E"
        stroke="#B8860B"
        strokeWidth="2.5"
      />
      {/* Lone star representing solo status */}
      <path
        d="M40 20L42.8 27L50.2 27.6L44.5 32.4L46.3 39.6L40 35.6L33.7 39.6L35.5 32.4L29.8 27.6L37.2 27L40 20Z"
        fill="#F0C74B"
      />
      {/* Small crown bars */}
      <path d="M33 8H47" stroke="#B8860B" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="40" cy="4.5" r="2.2" fill="#B8860B" />
    </svg>
  );
}

function HandwrittenSignature() {
  return (
    <svg
      width="180"
      height="44"
      viewBox="0 0 210 52"
      fill="none"
      aria-hidden="true"
      className="h-10 w-auto text-[#131A2E]"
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
      className="animate-doc-thud relative w-full rounded-xl bg-[#FDFBF4] p-2.5 sm:p-3.5 border-[2.5px] border-[#131A2E] shadow-[8px_8px_0px_#131A2E]"
      aria-label="Official Certificate from the Ministry of Single Affairs"
    >
      {/* Inner double engraved gold & navy border */}
      <div className="relative rounded-md border-[2.5px] border-[#B8860B] p-1.5">
        <div className="relative rounded-sm border border-[#131A2E]/85 px-5 py-7 sm:px-9 sm:py-9 text-center bg-[#FDFBF4]">
          {/* Ornate corner flourishes */}
          <CornerFlourish className="absolute top-2.5 left-2.5" />
          <CornerFlourish className="absolute top-2.5 right-2.5 rotate-90" />
          <CornerFlourish className="absolute bottom-2.5 right-2.5 rotate-180" />
          <CornerFlourish className="absolute bottom-2.5 left-2.5 -rotate-90" />

          {/* Ministry Crest */}
          <MinistryCrest />

          {/* Official Government Letterhead */}
          <p className="mt-2 font-mono text-[10px] sm:text-[11px] font-bold tracking-[0.22em] uppercase text-[#8A6508]">
            Official Sovereign Decree · 2026
          </p>

          <h2 className="mt-1.5 font-official text-2xl sm:text-4xl font-extrabold tracking-tight text-[#131A2E] text-balance">
            {OFFICIAL_MINISTRY_NAME}
          </h2>

          {/* Decorative gold divider */}
          <div className="mx-auto my-3.5 flex items-center justify-center gap-3 max-w-xs" aria-hidden="true">
            <span className="h-px flex-1 bg-[#B8860B]" />
            <span className="h-2 w-2 rotate-45 bg-[#B8860B]" />
            <span className="h-px flex-1 bg-[#B8860B]" />
          </div>

          <p className="font-mono text-[11px] text-[#4C5266] tabular-nums">
            <span>File No. {serial}</span>
            <span className="mx-2" aria-hidden="true">·</span>
            <span>Record {stampCount} of {totalAwards}</span>
          </p>

          {/* Main Certificate Title */}
          <h3 className="mt-5 font-official text-xl sm:text-2xl font-bold text-[#131A2E]">
            Certificate of Single Survival
          </h3>

          {/* Recipient Name */}
          <div className="mt-4 inline-block max-w-full">
            <p className="font-official text-3xl sm:text-4xl font-extrabold text-[#131A2E] break-words px-3">
              {name}
            </p>
            <div className="mx-auto mt-1 h-[2px] w-full bg-[#B8860B]" aria-hidden="true" />
          </div>

          {/* Exact Official Certification Body Text */}
          <p className="mt-5 font-official text-[15px] sm:text-[17px] leading-[1.7] text-[#1D243B] max-w-lg mx-auto text-balance">
            This certifies that <strong className="font-bold text-[#131A2E]">{name}</strong> survived all of 2026 without sharing fries, passwords or a phone charger. Their phone stayed loyal, mostly because only the network provider messaged it.
          </p>

          {/* Official Random Award Plaque */}
          <div className="mt-6 rounded-md border border-[#B8860B] bg-[#F5EFE0] px-4 py-4 sm:px-6">
            <p className="font-mono text-[10px] sm:text-[11px] font-bold tracking-[0.18em] uppercase text-[#8A6508]">
              Official Title Conferred
            </p>
            <p className="mt-1.5 font-official text-lg sm:text-2xl font-bold leading-snug text-[#131A2E] text-balance">
              {award.title}
            </p>
          </div>

          {/* Random 2027 Bureau Forecast */}
          <div className="mt-5 max-w-md mx-auto">
            <p className="font-mono text-[10px] sm:text-[11px] font-bold tracking-[0.18em] uppercase text-[#4C5266]">
              Official 2027 Forecast
            </p>
            <p className="mt-1.5 font-official italic text-base sm:text-lg leading-relaxed text-[#252D47] text-balance">
              “{forecast}”
            </p>
          </div>

          {/* Signature + Stamping Gold Seal row */}
          <div className="mt-7 pt-5 border-t border-[#D8CEB2] flex flex-col-reverse sm:flex-row items-center sm:items-end justify-between gap-6">
            <div className="text-center sm:text-left">
              <div className="flex justify-center sm:justify-start">
                <HandwrittenSignature />
              </div>
              <div className="mx-auto sm:mx-0 mt-1 h-[1.5px] w-52 bg-[#131A2E]" aria-hidden="true" />
              <p className="mt-2 font-official text-sm sm:text-base font-bold text-[#131A2E]">
                {OFFICIAL_SIGNER_NAME}
              </p>
              <p className="text-xs font-medium text-[#4C5266] leading-snug max-w-[240px]">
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
