import { Music2, Pause, Play, Volume2, VolumeX } from 'lucide-react';

interface MusicPlayerProps {
  isPlaying: boolean;
  isMuted: boolean;
  volume?: number;
  hasTrack?: boolean;
  onTogglePlay: () => void;
  onToggleMute: () => void;
  onVolumeChange?: (val: number) => void;
}

/**
 * Clean, minimal floating music pill — play/pause and mute/unmute with
 * subtle animated equalizer bars.
 */
export function MusicPlayer({
  isPlaying,
  isMuted,
  onTogglePlay,
  onToggleMute,
}: MusicPlayerProps) {
  return (
    <div className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-[max(1rem,env(safe-area-inset-right))] z-40">
      <div className="coquette-glass rounded-full p-1.5 flex items-center gap-1.5 shadow-lg">
        <button
          type="button"
          onClick={onTogglePlay}
          aria-label={isPlaying ? 'Pause music' : 'Play music'}
          className="w-9 h-9 rounded-full bg-gradient-to-br from-deep-rose to-dusty-rose text-white flex items-center justify-center shadow-sm active:scale-95 transition-transform cursor-pointer"
        >
          {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
        </button>

        <div className="flex items-center gap-2 px-1.5 text-deep-rose">
          {isPlaying && !isMuted ? (
            <span className="flex items-end gap-[2px] h-3.5" aria-hidden="true">
              <span className="w-[3px] h-full bg-deep-rose rounded-full animate-eq" />
              <span
                className="w-[3px] h-full bg-dusty-rose rounded-full animate-eq"
                style={{ animationDelay: '0.2s' }}
              />
              <span
                className="w-[3px] h-full bg-champagne rounded-full animate-eq"
                style={{ animationDelay: '0.4s' }}
              />
            </span>
          ) : (
            <Music2 className="w-4 h-4" />
          )}
        </div>

        <button
          type="button"
          onClick={onToggleMute}
          aria-label={isMuted ? 'Unmute sounds' : 'Mute sounds'}
          className="w-8 h-8 rounded-full hover:bg-blush/60 flex items-center justify-center text-deep-rose/85 transition-colors cursor-pointer"
        >
          {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
        </button>
      </div>
    </div>
  );
}
