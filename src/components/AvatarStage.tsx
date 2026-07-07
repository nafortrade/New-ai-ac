import { Play, Mic, Volume2, Captions, Maximize2, BotMessageSquare } from 'lucide-react';

interface AvatarStageProps {
  lessonTitle: string;
  compact?: boolean;
}

/**
 * The AI Avatar Teacher stage — a designed video surface (not a grey box):
 * gradient studio backdrop, animated presence ring, waveform, and player chrome.
 */
export default function AvatarStage({ lessonTitle, compact = false }: AvatarStageProps) {
  const bars = [14, 26, 18, 34, 22, 40, 28, 16, 30, 20, 36, 24, 12, 28, 18];
  return (
    <div className="overflow-hidden rounded-2xl border border-navy-800 bg-navy-950 shadow-lift">
      <div
        className={`relative flex items-center justify-center bg-hero-mesh ${
          compact ? 'aspect-video' : 'aspect-video md:aspect-[16/8]'
        }`}
      >
        {/* studio glow */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(16,185,129,0.16),transparent_65%)]" />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-navy-950/90 to-transparent" />

        {/* avatar presence */}
        <div className="relative flex flex-col items-center">
          <div className="relative">
            <span className="absolute inset-0 rounded-full bg-emerald-400/40 animate-pulse-ring" />
            <div className="relative flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 via-emerald-600 to-navy-700 shadow-glow ring-4 ring-white/20 sm:h-28 sm:w-28">
              <BotMessageSquare className="h-11 w-11 text-white" aria-hidden="true" />
            </div>
            <span className="absolute -bottom-1 -right-1 flex h-7 w-7 items-center justify-center rounded-full bg-gold-400 ring-4 ring-navy-950">
              <Mic className="h-3.5 w-3.5 text-navy-900" aria-hidden="true" />
            </span>
          </div>
          <p className="mt-5 font-display text-sm font-semibold text-white sm:text-base">
            Libya AI Academy · AI Tutor
          </p>
          <p className="mt-1 text-xs text-emerald-300">Now teaching: {lessonTitle}</p>

          {/* voice waveform */}
          <div className="mt-4 flex h-10 items-end gap-1" aria-hidden="true">
            {bars.map((h, i) => (
              <span
                key={i}
                className="w-1 rounded-full bg-emerald-400/80"
                style={{ height: `${h}px`, opacity: 0.4 + (h / 40) * 0.6 }}
              />
            ))}
          </div>
        </div>

        {/* play affordance */}
        <button
          type="button"
          className="group absolute inset-0 flex items-center justify-center"
          aria-label={`Play lesson: ${lessonTitle}`}
        >
          <span className="flex h-16 w-16 translate-y-0 items-center justify-center rounded-full bg-white/15 backdrop-blur-md ring-1 ring-white/30 transition-all duration-300 group-hover:scale-110 group-hover:bg-emerald-500/90">
            <Play className="ml-1 h-7 w-7 text-white" aria-hidden="true" />
          </span>
        </button>
      </div>

      {/* player chrome */}
      <div className="flex items-center gap-3 border-t border-white/10 bg-navy-900/80 px-4 py-3">
        <button type="button" aria-label="Play" className="text-white/90 transition-colors hover:text-emerald-300">
          <Play className="h-4 w-4" />
        </button>
        <div className="relative h-1.5 flex-1 rounded-full bg-white/15">
          <div className="absolute inset-y-0 left-0 w-[38%] rounded-full bg-gradient-to-r from-emerald-400 to-emerald-300" />
          <span className="absolute left-[38%] top-1/2 h-3.5 w-3.5 -translate-y-1/2 rounded-full bg-white shadow" />
        </div>
        <span className="text-xs tabular-nums text-navy-200">04:34 / 12:00</span>
        <div className="hidden items-center gap-3 sm:flex">
          <button type="button" aria-label="Volume" className="text-white/70 transition-colors hover:text-white">
            <Volume2 className="h-4 w-4" />
          </button>
          <button type="button" aria-label="Captions" className="text-white/70 transition-colors hover:text-white">
            <Captions className="h-4 w-4" />
          </button>
          <button type="button" aria-label="Fullscreen" className="text-white/70 transition-colors hover:text-white">
            <Maximize2 className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
