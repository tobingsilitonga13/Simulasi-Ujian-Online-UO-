import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Headphones,
  Music2,
  Pause,
  Play,
  Volume2,
  VolumeX,
  WifiOff,
} from 'lucide-react';

const RELAXATION_TRACK_IDS: readonly string[] = ['vL7ZGcsPOAY', 'gULxV6nlC5k'];

const MARQUEE_MESSAGE =
  'Mr. T: "Gunakan Headset/TWS untuk pengalaman lebih baik, dan latihan menjadi lebih rileks"';

export const RelaxationMusicPlayer: React.FC = () => {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [trackIndex, setTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isIframeReady, setIsIframeReady] = useState(false);
  const [isOnline, setIsOnline] = useState<boolean>(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );

  const origin =
    typeof window !== 'undefined' && window.location.origin ? window.location.origin : '';

  const initialVideoId = RELAXATION_TRACK_IDS[0];
  const playlistIds = RELAXATION_TRACK_IDS.join(',');
  const embedUrl = `https://www.youtube.com/embed/${initialVideoId}?enablejsapi=1&rel=0&playsinline=1&loop=1&playlist=${playlistIds}${
    origin ? `&origin=${encodeURIComponent(origin)}` : ''
  }`;

  const sendPlayerCommand = useCallback(
    (
      func: 'playVideo' | 'pauseVideo' | 'mute' | 'unMute' | 'loadVideoById',
      args: unknown[] = []
    ) => {
      const target = iframeRef.current?.contentWindow;
      if (!target) return;
      target.postMessage(
        JSON.stringify({
          event: 'command',
          func,
          args,
        }),
        '*'
      );
    },
    []
  );

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (typeof event.origin === 'string' && !event.origin.includes('youtube.com')) {
        return;
      }
      if (typeof event.data !== 'string') return;
      try {
        const payload = JSON.parse(event.data);
        if (payload?.event === 'infoDelivery' && payload?.info) {
          if (typeof payload.info.playerState === 'number') {
            if (payload.info.playerState === 1) {
              setIsPlaying(true);
            } else if (payload.info.playerState === 2) {
              setIsPlaying(false);
            } else if (payload.info.playerState === 0) {
              // Seamlessly advance between the unified tracks in a continuous loop
              setTrackIndex((prev) => {
                const next = (prev + 1) % RELAXATION_TRACK_IDS.length;
                sendPlayerCommand('loadVideoById', [RELAXATION_TRACK_IDS[next]]);
                return next;
              });
            }
          }
          if (typeof payload.info.muted === 'boolean') {
            setIsMuted(payload.info.muted);
          }
        }
      } catch {
        // Ignore non-JSON postMessage traffic
      }
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, [sendPlayerCommand]);

  const handleIframeLoad = () => {
    setIsIframeReady(true);
    const target = iframeRef.current?.contentWindow;
    if (!target) return;
    target.postMessage(
      JSON.stringify({
        event: 'listening',
        id: 'simulasi-uo-relax-audio',
        channel: 'widget',
      }),
      '*'
    );
  };

  const handleTogglePlay = () => {
    if (!isOnline) return;
    if (isPlaying) {
      sendPlayerCommand('pauseVideo');
      setIsPlaying(false);
    } else {
      if (isIframeReady && trackIndex !== 0) {
        sendPlayerCommand('loadVideoById', [RELAXATION_TRACK_IDS[trackIndex]]);
      } else {
        sendPlayerCommand('playVideo');
      }
      setIsPlaying(true);
    }
  };

  const handleToggleMute = () => {
    if (!isOnline) return;
    if (isMuted) {
      sendPlayerCommand('unMute');
      setIsMuted(false);
    } else {
      sendPlayerCommand('mute');
      setIsMuted(true);
    }
  };

  return (
    <aside
      aria-label="Panel Audio Relaksasi Simulasi"
      data-testid="relaxation-music-player"
      className="relative text-white border-b transition-colors"
      style={{
        backgroundColor: 'var(--theme-header-top)',
        borderColor: 'var(--theme-header-border)',
      }}
    >
      {/* Hidden audio-only YouTube player (kept rendered with 1x1 dimensions so browser keeps audio active) */}
      {isOnline && (
        <div
          aria-hidden="true"
          className="absolute left-0 top-0 w-px h-px overflow-hidden opacity-0 pointer-events-none"
        >
          <iframe
            ref={iframeRef}
            src={embedUrl}
            onLoad={handleIframeLoad}
            title="Audio Relaksasi Simulasi Ujian Online (YouTube)"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            referrerPolicy="strict-origin-when-cross-origin"
            tabIndex={-1}
            className="w-full h-full border-0"
          />
        </div>
      )}

      <div className="max-w-7xl mx-auto px-3 sm:px-6 h-10 flex items-center justify-between gap-2.5 sm:gap-3">
        {/* Left: Unified Audio Label */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0 text-xs">
          <Music2 className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--theme-accent)' }} aria-hidden="true" />
          <span className="hidden sm:inline font-semibold text-white whitespace-nowrap">
            Audio Relaksasi
          </span>
          {!isOnline && (
            <span className="inline-flex items-center gap-1 text-[11px] text-amber-300 whitespace-nowrap">
              <WifiOff className="w-3 h-3 shrink-0" aria-hidden="true" />
              <span>Offline</span>
            </span>
          )}
        </div>

        {/* Center: Colored Running Text (Arduino LED-style Ticker) from Mr. T */}
        <div
          data-testid="relax-arduino-marquee"
          className="flex-1 min-w-0 overflow-hidden rounded-md border border-white/15 bg-black/25 px-2.5 py-1 flex items-center gap-2"
        >
          <Headphones className="w-3.5 h-3.5 shrink-0 text-cyan-300" aria-hidden="true" />
          <div className="flex-1 min-w-0 overflow-hidden">
            <div className="arduino-marquee-track text-[11px] font-semibold tracking-wide whitespace-nowrap">
              <span className="arduino-marquee-colored pr-12">
                {MARQUEE_MESSAGE}
              </span>
              <span aria-hidden="true" className="arduino-marquee-colored pr-12">
                {MARQUEE_MESSAGE}
              </span>
            </div>
          </div>
        </div>

        {/* Right: Single Play/Pause + Mute Controls (No track switcher) */}
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={handleTogglePlay}
            disabled={!isOnline}
            aria-label={isPlaying ? 'Jeda audio relaksasi' : 'Putar audio relaksasi'}
            data-testid="relax-play-toggle"
            className={`px-2.5 py-1 rounded-md text-[11px] font-bold inline-flex items-center gap-1 transition-all whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
              isPlaying ? 'text-white' : ''
            }`}
            style={
              isPlaying
                ? { backgroundColor: 'var(--theme-secondary)' }
                : {
                    backgroundColor: 'var(--theme-accent)',
                    color: 'var(--theme-accent-text)',
                  }
            }
          >
            {isPlaying ? (
              <>
                <Pause className="w-3 h-3" aria-hidden="true" />
                <span>Jeda</span>
              </>
            ) : (
              <>
                <Play className="w-3 h-3 fill-current" aria-hidden="true" />
                <span>Putar</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleToggleMute}
            disabled={!isOnline}
            aria-label={isMuted ? 'Nyalakan suara' : 'Bisukan suara'}
            title={isMuted ? 'Nyalakan suara' : 'Bisukan suara'}
            className="p-1 rounded-md border text-white/90 hover:text-white hover:brightness-110 transition-all shrink-0 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            style={{
              backgroundColor: 'var(--theme-header-main)',
              borderColor: 'var(--theme-header-border)',
            }}
          >
            {isMuted ? (
              <VolumeX className="w-3.5 h-3.5" style={{ color: 'var(--theme-accent)' }} aria-hidden="true" />
            ) : (
              <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </aside>
  );
};
