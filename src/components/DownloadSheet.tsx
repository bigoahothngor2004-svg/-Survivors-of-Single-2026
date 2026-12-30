import {useEffect, useState} from 'react';
import {Check, Download, Share2, X} from 'lucide-react';
import {triggerBlobDownload} from '../utils/certificateImage';

interface DownloadSheetProps {
  open: boolean;
  onClose: () => void;
  blob: Blob | null;
  dataUrl: string;
  filename: string;
  name: string;
}

export function DownloadSheet({
  open,
  onClose,
  blob,
  dataUrl,
  filename,
  name,
}: DownloadSheetProps) {
  const [savedNotice, setSavedNotice] = useState<'idle' | 'downloaded' | 'shared'>('idle');

  useEffect(() => {
    if (!open) {
      setSavedNotice('idle');
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open || !dataUrl) return null;

  const canShareFile =
    typeof navigator !== 'undefined' &&
    typeof navigator.share === 'function' &&
    typeof navigator.canShare === 'function' &&
    blob !== null &&
    (() => {
      try {
        return navigator.canShare({files: [new File([blob], filename, {type: 'image/png'})]});
      } catch {
        return false;
      }
    })();

  const handleSaveViaShare = async () => {
    if (!blob || !navigator.share) return;
    try {
      const file = new File([blob], filename, {type: 'image/png'});
      await navigator.share({
        title: `Ministry of Single Affairs — ${name}`,
        files: [file],
      });
      setSavedNotice('shared');
      window.setTimeout(() => setSavedNotice('idle'), 2400);
    } catch {
      // User canceled share sheet — do nothing
    }
  };

  const handleDownloadClick = () => {
    if (blob) {
      triggerBlobDownload(blob, filename);
      setSavedNotice('downloaded');
      window.setTimeout(() => setSavedNotice('idle'), 2400);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#17142C]/65 backdrop-blur-[2px] p-0 sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="download-sheet-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md max-h-[92dvh] overflow-y-auto rounded-t-3xl sm:rounded-3xl bg-white border-t-[2.5px] sm:border-[2.5px] border-[#17142C] sm:shadow-[6px_6px_0px_#17142C] p-5 pb-7 sm:p-6 animate-card-enter"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mx-auto mb-3 h-1.5 w-11 rounded-full bg-[#DEDAD0] sm:hidden" aria-hidden="true" />

        <div className="flex items-start justify-between gap-3 mb-3">
          <div>
            <h2
              id="download-sheet-title"
              className="font-display text-xl font-extrabold tracking-tight text-[#17142C]"
            >
              Your certificate is ready
            </h2>
            <p className="mt-0.5 text-xs sm:text-sm text-[#5B5670]">
              Tap Save below, or press and hold the image to save it to Photos.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close download preview"
            className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl border-2 border-[#17142C] bg-[#F8F7F3] text-[#17142C] hover:bg-[#ECE9E0] shrink-0"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="overflow-hidden rounded-xl border-2 border-[#17142C] bg-[#EDE9DD]">
          <img
            src={dataUrl}
            alt={`Ministry of Single Affairs 2026 Certificate for ${name}`}
            className="block w-full h-auto max-h-[48dvh] object-contain mx-auto"
          />
        </div>

        <div className="mt-4 space-y-2.5">
          {canShareFile && (
            <button
              type="button"
              onClick={handleSaveViaShare}
              className="party-btn-primary w-full min-h-[48px] rounded-2xl px-5 py-3 font-bold text-base flex items-center justify-center gap-2 whitespace-nowrap"
            >
              {savedNotice === 'shared' ? (
                <>
                  <Check className="h-5 w-5 shrink-0" />
                  <span>Saved / Shared!</span>
                </>
              ) : (
                <>
                  <Share2 className="h-5 w-5 shrink-0" />
                  <span>Save to Photos or Share</span>
                </>
              )}
            </button>
          )}

          <button
            type="button"
            onClick={handleDownloadClick}
            className={`${
              canShareFile ? 'party-btn-secondary' : 'party-btn-primary'
            } w-full min-h-[48px] rounded-2xl px-5 py-3 font-bold text-base flex items-center justify-center gap-2 whitespace-nowrap`}
          >
            {savedNotice === 'downloaded' ? (
              <>
                <Check className="h-5 w-5 shrink-0" />
                <span>Download started!</span>
              </>
            ) : (
              <>
                <Download className="h-5 w-5 shrink-0" />
                <span>Download PNG image</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
