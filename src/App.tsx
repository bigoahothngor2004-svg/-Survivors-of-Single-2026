import {useCallback, useEffect, useMemo, useRef, useState, type FormEvent} from 'react';
import {Analytics} from '@vercel/analytics/react';
import confetti from 'canvas-confetti';
import {
  ArrowRight,
  Check,
  Download,
  Gift,
  RefreshCw,
  RotateCcw,
  Share2,
  Trophy,
} from 'lucide-react';
import {
  FORECASTS_2027,
  generateCertificateSerial,
  pickRandomAward,
  pickRandomItem,
  SINGLE_AWARDS_2026,
  type SingleAward,
} from './data/awards';
import {CertificateCard} from './components/CertificateCard';
import {DownloadSheet} from './components/DownloadSheet';
import {FireworksCanvas} from './components/FireworksCanvas';
import {Footer} from './components/Footer';
import {ShareSheet} from './components/ShareSheet';
import {
  needsDownloadPreviewSheet,
  renderCertificateAsset,
  type CertificateAsset,
} from './utils/certificateImage';

type Step = 'name' | 'countdown' | 'gift' | 'fireworks' | 'certificate';

const TARGET_DATE = new Date(2027, 0, 1, 0, 0, 0, 0).getTime();
const GIFT_IMG = '/src/assets/images/gift_box_party_1798647754003.jpg';
const TROPHY_IMG = '/src/assets/images/certificate_trophy_seal_1798647755391.jpg';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  reached: boolean;
}

function getTimeLeft(): TimeLeft {
  const diff = TARGET_DATE - Date.now();
  if (diff <= 0) {
    return {days: 0, hours: 0, minutes: 0, seconds: 0, reached: true};
  }
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return {days, hours, minutes, seconds, reached: false};
}

function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

function fireMiniConfetti() {
  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;

  confetti({
    particleCount: 65,
    spread: 75,
    origin: {y: 0.62},
    colors: ['#FF5C39', '#FFD23F', '#2563EB', '#0D9488', '#FFFFFF'],
    ticks: 180,
  });
}

function firePartyCannons() {
  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;

  const colors = ['#FF5C39', '#FFD23F', '#38BDF8', '#2DD4BF', '#FFFFFF'];
  confetti({
    particleCount: 55,
    angle: 60,
    spread: 65,
    origin: {x: 0, y: 0.72},
    colors,
  });
  confetti({
    particleCount: 55,
    angle: 120,
    spread: 65,
    origin: {x: 1, y: 0.72},
    colors,
  });
}

export default function App() {
  const [step, setStep] = useState<Step>('name');
  const [nameInput, setNameInput] = useState('');
  const [nameError, setNameError] = useState('');
  const [userName, setUserName] = useState('');
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() => getTimeLeft());
  const [openingGift, setOpeningGift] = useState(false);
  const [giftImgFailed, setGiftImgFailed] = useState(false);
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [seenIds, setSeenIds] = useState<number[]>([]);
  const [currentAward, setCurrentAward] = useState<SingleAward>(() => SINGLE_AWARDS_2026[0]);
  const [currentForecast, setCurrentForecast] = useState<string>(() => FORECASTS_2027[0]);
  const [stampCount, setStampCount] = useState(0);
  const [downloading, setDownloading] = useState(false);
  const [downloadStatus, setDownloadStatus] = useState<'idle' | 'done' | 'error'>('idle');
  const [downloadSheetOpen, setDownloadSheetOpen] = useState(false);
  const [certAsset, setCertAsset] = useState<CertificateAsset | null>(null);
  const [shareOpen, setShareOpen] = useState(false);
  const fireworksTimerRef = useRef<number | null>(null);
  const cannonTimerRef = useRef<number | null>(null);

  const localTimezoneLabel = useMemo(() => {
    try {
      return Intl.DateTimeFormat().resolvedOptions().timeZone.replace(/_/g, ' ');
    } catch {
      return 'Local time';
    }
  }, []);

  // Tick countdown live while on countdown screen
  useEffect(() => {
    if (step !== 'countdown') return;
    setTimeLeft(getTimeLeft());
    const id = window.setInterval(() => {
      setTimeLeft(getTimeLeft());
    }, 1000);
    return () => window.clearInterval(id);
  }, [step]);

  // Fireworks auto-advance & confetti bursts
  useEffect(() => {
    if (step !== 'fireworks') return;

    firePartyCannons();
    cannonTimerRef.current = window.setTimeout(() => {
      firePartyCannons();
    }, 1150);

    fireworksTimerRef.current = window.setTimeout(() => {
      setStep('certificate');
      window.setTimeout(() => fireMiniConfetti(), 120);
    }, 3300);

    return () => {
      if (fireworksTimerRef.current !== null) {
        window.clearTimeout(fireworksTimerRef.current);
      }
      if (cannonTimerRef.current !== null) {
        window.clearTimeout(cannonTimerRef.current);
      }
    };
  }, [step]);

  const assignFreshAward = useCallback((existingSeen: number[], prevForecast?: string) => {
    const next = pickRandomAward(existingSeen);
    const updatedSeen =
      existingSeen.length >= SINGLE_AWARDS_2026.length
        ? [next.id]
        : existingSeen.includes(next.id)
          ? existingSeen
          : [...existingSeen, next.id];
    setCurrentAward(next);
    setSeenIds(updatedSeen);
    setCurrentForecast(pickRandomItem(FORECASTS_2027, prevForecast));
    setStampCount((c) => c + 1);
    setDownloadStatus('idle');
  }, []);

  const handleNameSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = nameInput.trim();
    if (!cleaned) {
      setNameError('Enter your name so we know who gets the trophy.');
      return;
    }
    setNameError('');
    setUserName(cleaned);
    assignFreshAward([]);
    setStep('countdown');
  };

  const handleOpenGift = () => {
    if (openingGift) return;
    setOpeningGift(true);
    fireMiniConfetti();
    window.setTimeout(() => {
      setOpeningGift(false);
      setStep('fireworks');
    }, 480);
  };

  const handleSkipToCertificate = () => {
    if (fireworksTimerRef.current !== null) {
      window.clearTimeout(fireworksTimerRef.current);
    }
    if (cannonTimerRef.current !== null) {
      window.clearTimeout(cannonTimerRef.current);
    }
    setStep('certificate');
    fireMiniConfetti();
  };

  const handleAnotherAward = () => {
    assignFreshAward(seenIds, currentForecast);
    fireMiniConfetti();
  };

  const handleFallbackDownloadClick = async () => {
    setDownloading(true);
    setDownloadStatus('idle');
    try {
      const asset = await renderCertificateAsset(userName, currentAward, currentForecast, serial);
      if (!asset) throw new Error('Image unavailable');
      setCertAsset((prev) => {
        if (prev?.objectUrl) URL.revokeObjectURL(prev.objectUrl);
        return asset;
      });
      setDownloadSheetOpen(true);
      setDownloadStatus('done');
      window.setTimeout(() => setDownloadStatus('idle'), 2800);
    } catch {
      setDownloadStatus('error');
    } finally {
      setDownloading(false);
    }
  };

  const handleStartOver = () => {
    setShareOpen(false);
    setOpeningGift(false);
    setDownloadStatus('idle');
    setStep('name');
  };

  const handleReplayFireworks = () => {
    setStep('fireworks');
  };

  const serial = useMemo(
    () => generateCertificateSerial(userName || 'Survivor', currentAward.id),
    [userName, currentAward.id],
  );

  // Pre-render the certificate PNG whenever the certificate screen is active
  // so Download certificate is a real synchronous <a download> link.
  useEffect(() => {
    if (step !== 'certificate') return;
    let cancelled = false;
    let createdUrl = '';

    renderCertificateAsset(userName, currentAward, currentForecast, serial)
      .then((asset) => {
        if (cancelled || !asset) {
          if (asset?.objectUrl) URL.revokeObjectURL(asset.objectUrl);
          return;
        }
        createdUrl = asset.objectUrl;
        setCertAsset((prev) => {
          if (prev?.objectUrl && prev.objectUrl !== asset.objectUrl) {
            URL.revokeObjectURL(prev.objectUrl);
          }
          return asset;
        });
      })
      .catch(() => {
        // User can still retry via button click
      });

    return () => {
      cancelled = true;
      if (createdUrl) {
        const urlToRevoke = createdUrl;
        window.setTimeout(() => URL.revokeObjectURL(urlToRevoke), 15000);
      }
    };
  }, [step, userName, currentAward, currentForecast, serial]);

  const isFireworks = step === 'fireworks';
  const stepNumber =
    step === 'name'
      ? 1
      : step === 'countdown'
        ? 2
        : step === 'gift' || step === 'fireworks'
          ? 3
          : 4;

  return (
    <div
      className={`app-shell relative transition-colors duration-300 ${
        isFireworks ? 'bg-[#17142C] text-white' : 'party-backdrop text-[#17142C]'
      }`}
    >
      {/* Subtle readability wash over party dots */}
      {!isFireworks && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 bg-[#F8F7F3]/75"
        />
      )}

      {/* Fireworks canvas layer */}
      <FireworksCanvas active={isFireworks} />

      {/* Top Bar */}
      {!isFireworks && (
        <header className="app-header relative z-10 px-3 sm:px-8 pt-2 sm:pt-4 pb-1 shrink-0">
          <div className="mx-auto max-w-4xl flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={handleStartOver}
              className="app-header-btn font-display text-[clamp(0.95rem,4.2vw,1.25rem)] font-extrabold tracking-tight text-[#17142C] whitespace-nowrap shrink-0 min-h-[36px] sm:min-h-[44px] flex items-center"
            >
              Survivors of Single 2026
            </button>
            <div className="text-[11px] sm:text-sm font-medium text-[#5B5670] whitespace-nowrap shrink-0 tabular-nums">
              Step {stepNumber} of 4
            </div>
          </div>
        </header>
      )}

      {/* Main Content Stage */}
      <main className="app-main relative z-10 flex-1 flex items-center justify-center w-full px-3 sm:px-6 py-2 sm:py-6">
        {/* STEP 1: ENTER NAME */}
        {step === 'name' && (
          <section className="w-full max-w-lg sm:max-w-xl animate-card-enter">
            <div className="party-card first-screen-card rounded-2xl sm:rounded-3xl p-4 sm:p-9 text-center">
              <div className="first-screen-trophy mx-auto mb-2 sm:mb-4 h-20 w-20 sm:h-36 sm:w-36 flex items-center justify-center animate-float-slow">
                {!heroImgFailed ? (
                  <img
                    src={TROPHY_IMG}
                    alt="Celebration trophy wearing a striped party hat"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgFailed(true)}
                    className="h-full w-full object-contain mix-blend-multiply select-none"
                  />
                ) : (
                  <div className="h-[72px] w-[72px] sm:h-28 sm:w-28 rounded-full bg-[#FFD23F] border-[2.5px] border-[#17142C] flex items-center justify-center">
                    <Trophy className="h-9 w-9 sm:h-14 sm:w-14 text-[#17142C]" />
                  </div>
                )}
              </div>

              <p className="first-screen-kicker text-[11px] sm:text-sm font-semibold text-[#FF5C39]">
                New Year’s Eve Club · 2026 Edition
              </p>

              <h1 className="first-screen-title mt-1 sm:mt-2 font-display text-[28px] sm:text-5xl font-extrabold leading-[1.08] tracking-tight text-[#17142C] text-balance">
                You survived 2026 single.
              </h1>

              <p className="first-screen-desc mt-2 sm:mt-3 text-[14px] sm:text-lg leading-[1.4] sm:leading-relaxed text-[#4B4663] max-w-md mx-auto text-balance">
                One plate, full blanket rights, and zero midnight drama. Grab your official award certificate for the ride into 2027.
              </p>

              <form onSubmit={handleNameSubmit} className="first-screen-form mt-3 sm:mt-6 text-left max-w-sm mx-auto" noValidate>
                <label
                  htmlFor="survivor-name"
                  className="first-screen-label block text-xs sm:text-sm font-bold text-[#17142C] mb-1.5"
                >
                  What should we put on your certificate?
                </label>
                <input
                  id="survivor-name"
                  type="text"
                  value={nameInput}
                  onChange={(e) => {
                    setNameInput(e.target.value);
                    if (nameError) setNameError('');
                  }}
                  placeholder="Enter your name"
                  maxLength={32}
                  autoComplete="given-name"
                  className="first-screen-input w-full h-[48px] sm:h-auto sm:min-h-[52px] rounded-xl sm:rounded-2xl border-2 sm:border-[2.5px] border-[#17142C] bg-[#F8F7F3] px-3.5 py-2.5 text-base font-semibold text-[#17142C] placeholder:text-[#7D7891] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#FFD23F]/60 transition"
                />
                {nameError && (
                  <p className="mt-1.5 text-xs sm:text-sm font-semibold text-[#C8371B]" role="alert">
                    {nameError}
                  </p>
                )}

                <button
                  type="submit"
                  className="first-screen-btn party-btn-primary mt-2.5 sm:mt-4 w-full h-[48px] sm:h-auto sm:min-h-[54px] rounded-xl sm:rounded-2xl px-5 py-2.5 sm:py-3.5 font-display text-base sm:text-lg font-bold flex items-center justify-center gap-2 whitespace-nowrap"
                >
                  <span>Start countdown</span>
                  <ArrowRight className="h-5 w-5 shrink-0" />
                </button>
              </form>
            </div>
          </section>
        )}

        {/* STEP 2: COUNTDOWN TO JAN 1, 2027 */}
        {step === 'countdown' && (
          <section className="w-full max-w-lg sm:max-w-2xl animate-card-enter">
            <div className="party-card rounded-2xl sm:rounded-3xl p-4 sm:p-9 text-center">
              <p className="text-xs sm:text-sm font-semibold text-[#2563EB]">
                Ready for midnight, {userName}?
              </p>

              <h1 className="mt-1 sm:mt-2 font-display text-[clamp(1.6rem,6.5vw,3rem)] font-extrabold leading-[1.06] tracking-tight text-[#17142C] text-balance">
                {timeLeft.reached ? 'Happy New Year 2027!' : 'Countdown to 2027'}
              </h1>

              <p className="mt-1.5 text-xs sm:text-base text-[#5B5670]">
                {timeLeft.reached
                  ? 'Midnight is here. Your single-survivor reward is unlocked.'
                  : `January 1, 2027 at 00:00 · ${localTimezoneLabel}`}
              </p>

              {/* 2x2 on mobile, 4-across on sm+ */}
              <div
                className="mt-4 sm:mt-7 grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-4"
                aria-live="polite"
                aria-atomic="true"
              >
                {[
                  {label: 'Days', value: String(timeLeft.days), bar: '#FF5C39'},
                  {label: 'Hours', value: pad2(timeLeft.hours), bar: '#FFD23F'},
                  {label: 'Minutes', value: pad2(timeLeft.minutes), bar: '#2563EB'},
                  {label: 'Seconds', value: pad2(timeLeft.seconds), bar: '#0D9488'},
                ].map((unit) => (
                  <div
                    key={unit.label}
                    className="rounded-xl sm:rounded-2xl bg-[#F8F7F3] border-2 border-[#17142C] overflow-hidden pt-3.5 pb-3 sm:pt-5 sm:pb-4 px-2 flex flex-col items-center"
                  >
                    <span className="font-mono text-[clamp(1.85rem,7.2vw,3rem)] font-bold text-[#17142C] tabular-nums leading-none">
                      {unit.value}
                    </span>
                    <span className="mt-1.5 sm:mt-2.5 text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#5B5670]">
                      {unit.label}
                    </span>
                    <span
                      className="mt-2.5 sm:mt-4 h-1 sm:h-1.5 w-8 sm:w-10 rounded-full"
                      style={{backgroundColor: unit.bar}}
                      aria-hidden="true"
                    />
                  </div>
                ))}
              </div>

              <div className="mt-5 sm:mt-8 flex flex-col items-center gap-1.5 sm:gap-3 max-w-xs mx-auto">
                <button
                  type="button"
                  onClick={() => setStep('gift')}
                  className="party-btn-secondary w-full min-h-[48px] sm:min-h-[54px] rounded-xl sm:rounded-2xl px-5 py-2.5 sm:py-3.5 font-display text-base sm:text-lg font-bold flex items-center justify-center gap-2 whitespace-nowrap"
                >
                  <Gift className="h-5 w-5 shrink-0" />
                  <span>{timeLeft.reached ? 'Open your gift' : 'Peek early'}</span>
                </button>

                <button
                  type="button"
                  onClick={handleStartOver}
                  className="min-h-[38px] sm:min-h-[44px] px-4 text-xs sm:text-sm font-semibold text-[#5B5670] hover:text-[#17142C] underline underline-offset-4 whitespace-nowrap"
                >
                  Change name
                </button>
              </div>
            </div>
          </section>
        )}

        {/* STEP 3: TAP GIFT BOX */}
        {step === 'gift' && (
          <section className="w-full max-w-lg animate-card-enter">
            <div className="party-card rounded-2xl sm:rounded-3xl p-4 sm:p-9 text-center">
              <p className="text-xs sm:text-sm font-semibold text-[#0D9488]">
                A little something for {userName}
              </p>

              <h1 className="mt-1 sm:mt-2 font-display text-[clamp(1.5rem,6vw,2.5rem)] font-extrabold leading-[1.08] tracking-tight text-[#17142C] text-balance">
                Tap the gift box to open it
              </h1>

              <p className="mt-1.5 sm:mt-2 text-[clamp(0.84rem,3.3vw,1rem)] text-[#5B5670] max-w-sm mx-auto">
                Fireworks and your official 2026 award are waiting inside.
              </p>

              <button
                type="button"
                onClick={handleOpenGift}
                disabled={openingGift}
                aria-label="Open your New Year gift box"
                className="group relative mx-auto my-4 sm:my-7 flex h-[clamp(160px,28dvh,248px)] w-[clamp(160px,28dvh,248px)] items-center justify-center rounded-full bg-[#F8F7F3] border-[2.5px] border-[#17142C] shadow-[5px_5px_0px_#17142C] sm:shadow-[6px_6px_0px_#17142C] transition-transform duration-150 hover:scale-[1.03] active:scale-[0.97] focus-visible:ring-4 focus-visible:ring-[#FFD23F]"
              >
                <div
                  className={`h-[78%] w-[78%] flex items-center justify-center ${
                    openingGift ? 'animate-gift-pop' : 'animate-gift-wiggle'
                  }`}
                >
                  {!giftImgFailed ? (
                    <img
                      src={GIFT_IMG}
                      alt="Wrapped coral and yellow striped gift box with teal ribbon bow"
                      referrerPolicy="no-referrer"
                      onError={() => setGiftImgFailed(true)}
                      className="h-full w-full object-contain mix-blend-multiply select-none pointer-events-none"
                    />
                  ) : (
                    <Gift className="h-20 w-20 sm:h-28 sm:w-28 text-[#FF5C39]" />
                  )}
                </div>
              </button>

              <button
                type="button"
                onClick={handleOpenGift}
                disabled={openingGift}
                className="party-btn-primary w-full max-w-xs mx-auto min-h-[48px] sm:min-h-[54px] rounded-xl sm:rounded-2xl px-6 py-2.5 sm:py-3.5 font-display text-base sm:text-lg font-bold flex items-center justify-center gap-2 whitespace-nowrap disabled:opacity-70"
              >
                <span>{openingGift ? 'Opening…' : 'Open gift box'}</span>
              </button>
            </div>
          </section>
        )}

        {/* STEP 4: FIREWORKS FINALE */}
        {step === 'fireworks' && (
          <section className="w-full max-w-xl text-center animate-card-enter px-2">
            <p className="text-xs sm:text-base font-semibold tracking-wide text-[#FFD23F]">
              Cheers to 2027
            </p>
            <h1 className="mt-2 sm:mt-3 font-display text-[clamp(2rem,8.5vw,3.75rem)] font-extrabold leading-[1.06] tracking-tight text-white text-balance drop-shadow-[0_4px_18px_rgba(0,0,0,0.55)]">
              Happy New Year, {userName}!
            </h1>
            <p className="mt-3 sm:mt-4 text-[clamp(0.95rem,4vw,1.25rem)] font-medium text-white/90 max-w-md mx-auto text-balance">
              You officially survived 2026 solo — and looked great doing it.
            </p>
            <button
              type="button"
              onClick={handleSkipToCertificate}
              className="mt-6 sm:mt-8 inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl sm:rounded-2xl border-2 border-white/80 bg-white/15 px-6 py-2.5 font-bold text-white backdrop-blur-sm hover:bg-white/25 transition whitespace-nowrap"
            >
              <span>See certificate now</span>
              <ArrowRight className="h-5 w-5 shrink-0" />
            </button>
          </section>
        )}

        {/* STEP 5: CERTIFICATE */}
        {step === 'certificate' && (
          <section className="w-full max-w-xl sm:max-w-2xl">
            <CertificateCard
              name={userName}
              award={currentAward}
              forecast={currentForecast}
              serial={serial}
              stampCount={seenIds.length || 1}
              totalAwards={SINGLE_AWARDS_2026.length}
            />

            {/* Primary thumb-friendly actions */}
            <div className="mt-3 sm:mt-5 grid grid-cols-[1.55fr_1fr] sm:grid-cols-2 gap-2 sm:gap-3">
              {certAsset ? (
                <a
                  href={certAsset.objectUrl || certAsset.dataUrl}
                  download={certAsset.filename}
                  onClick={(e) => {
                    if (needsDownloadPreviewSheet()) {
                      e.preventDefault();
                      setDownloadSheetOpen(true);
                    }
                    setDownloadStatus('done');
                    window.setTimeout(() => setDownloadStatus('idle'), 2800);
                  }}
                  className="party-btn-primary min-h-[44px] sm:min-h-[54px] rounded-xl sm:rounded-2xl px-3 sm:px-6 py-2 sm:py-3.5 font-display text-[13px] sm:text-lg font-bold flex items-center justify-center gap-1.5 sm:gap-2 whitespace-nowrap no-underline"
                >
                  {downloadStatus === 'done' ? (
                    <>
                      <Check className="h-4 w-4 sm:h-5 sm:w-5 shrink-0" />
                      <span>Downloaded!</span>
                    </>
                  ) : (
                    <>
                      <Download className="h-4 w-4 sm:h-5 sm:w-5 shrink-0" />
                      <span>Download certificate</span>
                    </>
                  )}
                </a>
              ) : (
                <button
                  type="button"
                  disabled={downloading}
                  onClick={handleFallbackDownloadClick}
                  className="party-btn-primary min-h-[44px] sm:min-h-[54px] rounded-xl sm:rounded-2xl px-3 sm:px-6 py-2 sm:py-3.5 font-display text-[13px] sm:text-lg font-bold flex items-center justify-center gap-1.5 sm:gap-2 whitespace-nowrap disabled:opacity-65"
                >
                  <Download className="h-4 w-4 sm:h-5 sm:w-5 shrink-0" />
                  <span>{downloading ? 'Preparing…' : 'Download certificate'}</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => setShareOpen(true)}
                className="party-btn-ghost min-h-[44px] sm:min-h-[54px] rounded-xl sm:rounded-2xl px-3 sm:px-6 py-2 sm:py-3.5 font-display text-[13px] sm:text-lg font-bold flex items-center justify-center gap-1.5 sm:gap-2 whitespace-nowrap"
              >
                <Share2 className="h-4 w-4 sm:h-5 sm:w-5 shrink-0" />
                <span>Share</span>
              </button>

              <button
                type="button"
                onClick={handleAnotherAward}
                className="party-btn-secondary col-span-2 min-h-[42px] sm:min-h-[52px] rounded-xl sm:rounded-2xl px-4 sm:px-6 py-2 sm:py-3 font-display text-[14px] sm:text-lg font-bold flex items-center justify-center gap-1.5 sm:gap-2 whitespace-nowrap"
              >
                <RefreshCw className="h-4 w-4 sm:h-5 sm:w-5 shrink-0" />
                <span>Get another award</span>
              </button>
            </div>

            {downloadStatus === 'error' && (
              <p className="mt-2 text-center text-xs sm:text-sm font-semibold text-[#C8371B]" role="status">
                Could not generate the image. Please try again.
              </p>
            )}

            {/* Quiet secondary links */}
            <div className="mt-1.5 sm:mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-0.5 text-xs sm:text-sm font-semibold text-[#5B5670]">
              <button
                type="button"
                onClick={handleReplayFireworks}
                className="min-h-[34px] sm:min-h-[44px] inline-flex items-center gap-1.5 hover:text-[#17142C] underline underline-offset-4 whitespace-nowrap"
              >
                <span>Replay fireworks</span>
              </button>
              <span aria-hidden="true" className="text-[#C7C2B6]">·</span>
              <button
                type="button"
                onClick={handleStartOver}
                className="min-h-[34px] sm:min-h-[44px] inline-flex items-center gap-1.5 hover:text-[#17142C] underline underline-offset-4 whitespace-nowrap"
              >
                <RotateCcw className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" />
                <span>Start over</span>
              </button>
            </div>
          </section>
        )}
      </main>

      {/* Required Footer on EVERY screen */}
      <Footer dark={isFireworks} />

      {/* Share Sheet */}
      <ShareSheet
        open={shareOpen}
        onClose={() => setShareOpen(false)}
        name={userName}
        award={currentAward}
        forecast={currentForecast}
        serial={serial}
      />

      {/* Mobile / In-App Browser Download Preview Sheet */}
      <DownloadSheet
        open={downloadSheetOpen}
        onClose={() => setDownloadSheetOpen(false)}
        blob={certAsset?.blob ?? null}
        dataUrl={certAsset?.dataUrl ?? ''}
        objectUrl={certAsset?.objectUrl ?? ''}
        filename={certAsset?.filename ?? 'ministry-of-single-affairs-2026-certificate.png'}
        name={userName}
      />

      <Analytics />
    </div>
  );
}
