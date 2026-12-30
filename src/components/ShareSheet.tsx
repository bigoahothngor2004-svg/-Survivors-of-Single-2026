import {useEffect, useState} from 'react';
import {Check, Copy, Download, Share2, X} from 'lucide-react';
import {OFFICIAL_MINISTRY_NAME, OFFICIAL_SEAL_TEXT, type SingleAward} from '../data/awards';
import {renderCertificatePng} from '../utils/certificateImage';

interface ShareSheetProps {
  open: boolean;
  onClose: () => void;
  name: string;
  award: SingleAward;
  forecast: string;
  serial: string;
}

export function ShareSheet({open, onClose, name, award, forecast, serial}: ShareSheetProps) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'downloaded' | 'shared' | 'error'>('idle');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!open) {
      setStatus('idle');
      setBusy(false);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const shareText = `Official decree from the ${OFFICIAL_MINISTRY_NAME}: ${name} survived all of 2026 and won "${award.title}" (${OFFICIAL_SEAL_TEXT}). 2027 forecast: "${forecast}"`;

  const handleCopyText = async () => {
    try {
      await navigator.clipboard.writeText(shareText);
      setStatus('copied');
      window.setTimeout(() => setStatus('idle'), 2600);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = shareText;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        setStatus('copied');
        window.setTimeout(() => setStatus('idle'), 2600);
      } catch {
        setStatus('error');
      } finally {
        document.body.removeChild(textarea);
      }
    }
  };

  const handleDownloadPng = async () => {
    setBusy(true);
    try {
      const blob = await renderCertificatePng(name, award, forecast, serial);
      if (!blob) throw new Error('Image unavailable');
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `ministry-of-single-affairs-2026-${name.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'certificate'}.png`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      setStatus('downloaded');
      window.setTimeout(() => setStatus('idle'), 2800);
    } catch {
      setStatus('error');
    } finally {
      setBusy(false);
    }
  };

  const handleNativeShare = async () => {
    setBusy(true);
    try {
      const blob = await renderCertificatePng(name, award, forecast, serial);
      if (navigator.share) {
        const file = blob
          ? new File([blob], 'ministry-of-single-affairs-2026.png', {type: 'image/png'})
          : null;
        if (file && navigator.canShare && navigator.canShare({files: [file]})) {
          await navigator.share({
            title: 'Ministry of Single Affairs — 2026 Certificate',
            text: shareText,
            files: [file],
          });
        } else {
          await navigator.share({
            title: 'Ministry of Single Affairs — 2026 Certificate',
            text: shareText,
          });
        }
        setStatus('shared');
        window.setTimeout(() => setStatus('idle'), 2400);
      } else {
        await handleCopyText();
      }
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        setStatus('idle');
      } else {
        await handleCopyText();
      }
    } finally {
      setBusy(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#17142C]/55 backdrop-blur-[2px] p-0 sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="share-sheet-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-t-3xl sm:rounded-3xl bg-white border-t-[2.5px] sm:border-[2.5px] border-[#17142C] sm:shadow-[6px_6px_0px_#17142C] p-6 pb-8 sm:pb-6 animate-card-enter"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mx-auto mb-4 h-1.5 w-11 rounded-full bg-[#DEDAD0] sm:hidden" aria-hidden="true" />

        <div className="flex items-start justify-between gap-4 mb-5">
          <div>
            <h2
              id="share-sheet-title"
              className="font-display text-2xl font-extrabold tracking-tight text-[#17142C]"
            >
              Share your decree
            </h2>
            <p className="mt-1 text-sm text-[#5B5670]">
              Send your official certificate to the group chat or save it as an image.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close share menu"
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl border-2 border-[#17142C] bg-[#F8F7F3] text-[#17142C] hover:bg-[#ECE9E0] shrink-0"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-3">
          <button
            type="button"
            disabled={busy}
            onClick={handleNativeShare}
            className="party-btn-primary w-full min-h-[50px] rounded-2xl px-5 py-3 font-bold text-base flex items-center justify-center gap-2.5 whitespace-nowrap disabled:opacity-60"
          >
            <Share2 className="h-5 w-5 shrink-0" />
            <span>{typeof navigator !== 'undefined' && 'share' in navigator ? 'Share now' : 'Copy share message'}</span>
          </button>

          <button
            type="button"
            disabled={busy}
            onClick={handleDownloadPng}
            className="party-btn-secondary w-full min-h-[50px] rounded-2xl px-5 py-3 font-bold text-base flex items-center justify-center gap-2.5 whitespace-nowrap disabled:opacity-60"
          >
            <Download className="h-5 w-5 shrink-0" />
            <span>{busy ? 'Creating image…' : 'Download certificate'}</span>
          </button>

          <button
            type="button"
            onClick={handleCopyText}
            className="party-btn-ghost w-full min-h-[48px] rounded-2xl px-5 py-3 font-bold text-sm flex items-center justify-center gap-2 whitespace-nowrap"
          >
            {status === 'copied' ? (
              <>
                <Check className="h-4 w-4 text-[#0D9488] shrink-0" />
                <span>Message copied!</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4 shrink-0" />
                <span>Copy text caption</span>
              </>
            )}
          </button>
        </div>

        {status === 'downloaded' && (
          <p className="mt-4 text-center text-sm font-semibold text-[#0D9488]" role="status">
            Saved! Check your downloads folder.
          </p>
        )}
        {status === 'shared' && (
          <p className="mt-4 text-center text-sm font-semibold text-[#0D9488]" role="status">
            Shared successfully!
          </p>
        )}
        {status === 'error' && (
          <p className="mt-4 text-center text-sm font-semibold text-[#C8371B]" role="status">
            Could not complete that action. Try copying the text caption instead.
          </p>
        )}
      </div>
    </div>
  );
}
