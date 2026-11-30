import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  MusicNotes,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  SpeakerHigh,
  SpeakerSlash,
  X,
} from '@phosphor-icons/react';
import './MusicDock.css';

const FULL_TRACKS = [
  {
    id: 'the-abyss',
    title: 'The Abyss',
    artist: 'The Weeknd · Lana Del Rey',
    filterGroups: ['The Weeknd', 'Lana Del Rey'],
    videoId: 'S3ncfrQPpjs',
    durationSec: 283,
    artwork:
      'https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/49/9b/6e/499b6e2d-648f-1a4e-31b8-fb7f06a8123c/25UMGIM09490.rgb.jpg/100x100bb.jpg',
  },
  {
    id: 'one-of-the-girls',
    title: 'One Of The Girls',
    artist: 'The Weeknd · JENNIE · Lily-Rose Depp',
    filterGroups: ['The Weeknd'],
    videoId: 'f1r0XZLNlGQ',
    durationSec: 245,
    artwork:
      'https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/db/28/e7/db28e7c3-f53a-76c8-eaa4-d92a22e4f160/23UMGIM72115.rgb.jpg/100x100bb.jpg',
  },
  {
    id: 'stargirl',
    title: 'Stargirl Interlude',
    artist: 'The Weeknd · Lana Del Rey',
    filterGroups: ['The Weeknd', 'Lana Del Rey'],
    videoId: 'TkxVOa6u59M',
    durationSec: 112,
    artwork:
      'https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/e2/61/f8/e261f8c1-73db-9a7a-c89e-1068f19970e0/16UMGIM67863.rgb.jpg/100x100bb.jpg',
  },
  {
    id: 'lust-for-life',
    title: 'Lust for Life',
    artist: 'Lana Del Rey · The Weeknd',
    filterGroups: ['Lana Del Rey', 'The Weeknd'],
    videoId: '2PHKgCIuYYs',
    durationSec: 264,
    artwork:
      'https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/fc/d3/81/fcd381c9-451f-0917-da01-06678a92b85c/17UMGIM90308.rgb.jpg/100x100bb.jpg',
  },
  {
    id: 'west-coast',
    title: 'West Coast',
    artist: 'Lana Del Rey',
    filterGroups: ['Lana Del Rey'],
    videoId: 'oKxuiw3iMBE',
    durationSec: 256,
    artwork:
      'https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/18/3f/ad/183fadf3-0d36-6db2-b733-d8f032654b07/14UMGIM20562.rgb.jpg/100x100bb.jpg',
  },
  {
    id: 'born-to-die',
    title: 'Born to Die',
    artist: 'Lana Del Rey',
    filterGroups: ['Lana Del Rey'],
    videoId: 'Bag1gUxuU0g',
    durationSec: 286,
    artwork:
      'https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/5f/d9/63/5fd96387-45fa-6b94-afd8-7b2c4a24a93b/11UMGIM38959.rgb.jpg/100x100bb.jpg',
  },
  {
    id: 'music-to-watch-boys-to',
    title: 'Music To Watch Boys To',
    artist: 'Lana Del Rey',
    filterGroups: ['Lana Del Rey'],
    videoId: '5kYsxoWfjCg',
    durationSec: 291,
    artwork:
      'https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/a2/e1/35/a2e1350a-c739-dc75-93f5-b3e8b33d7d7e/15UMGIM44419.rgb.jpg/100x100bb.jpg',
  },
  {
    id: 'diet-mountain-dew',
    title: 'Diet Mountain Dew',
    artist: 'Lana Del Rey',
    filterGroups: ['Lana Del Rey'],
    videoId: '1nPi_r5z_Mk',
    durationSec: 223,
    artwork:
      'https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/5f/d9/63/5fd96387-45fa-6b94-afd8-7b2c4a24a93b/11UMGIM38959.rgb.jpg/100x100bb.jpg',
  },
  {
    id: 'salvatore',
    title: 'Salvatore',
    artist: 'Lana Del Rey',
    filterGroups: ['Lana Del Rey'],
    videoId: 'GVQON-muEFc',
    durationSec: 281,
    artwork:
      'https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/a2/e1/35/a2e1350a-c739-dc75-93f5-b3e8b33d7d7e/15UMGIM44419.rgb.jpg/100x100bb.jpg',
  },
  {
    id: 'summertime-sadness',
    title: 'Summertime Sadness',
    artist: 'Lana Del Rey',
    filterGroups: ['Lana Del Rey'],
    videoId: 'TdrL3QxjyVw',
    durationSec: 265,
    artwork:
      'https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/5f/d9/63/5fd96387-45fa-6b94-afd8-7b2c4a24a93b/11UMGIM38959.rgb.jpg/100x100bb.jpg',
  },
  {
    id: 'young-and-beautiful',
    title: 'Young and Beautiful',
    artist: 'Lana Del Rey',
    filterGroups: ['Lana Del Rey'],
    videoId: 'o_1aF54DO60',
    durationSec: 236,
    artwork:
      'https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/e3/e3/13/e3e31393-abf5-e9b1-edc4-20ede35d0c75/13UMGIM43701.rgb.jpg/100x100bb.jpg',
  },
  {
    id: 'blinding-lights',
    title: 'Blinding Lights',
    artist: 'The Weeknd',
    filterGroups: ['The Weeknd'],
    videoId: 'fHI8X4OXluQ',
    durationSec: 202,
    artwork:
      'https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/6f/bc/e6/6fbce6c4-c38c-72d8-4fd0-66cfff32f679/20UMGIM12176.rgb.jpg/100x100bb.jpg',
  },
  {
    id: 'starboy',
    title: 'Starboy',
    artist: 'The Weeknd',
    filterGroups: ['The Weeknd'],
    videoId: 'Rif-RTvmmss',
    durationSec: 230,
    artwork:
      'https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/b5/92/bb/b592bb72-52e3-e756-9b26-9f56d08f47ab/16UMGIM67864.rgb.jpg/100x100bb.jpg',
  },
  {
    id: 'after-hours',
    title: 'After Hours',
    artist: 'The Weeknd',
    filterGroups: ['The Weeknd'],
    videoId: 'ygTZZpVkmKg',
    durationSec: 361,
    artwork:
      'https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/6f/bc/e6/6fbce6c4-c38c-72d8-4fd0-66cfff32f679/20UMGIM12176.rgb.jpg/100x100bb.jpg',
  },
];

const FILTERS = ['All', 'Lana Del Rey', 'The Weeknd'];

let ytApiPromise = null;
function loadYouTubeIframeAPI() {
  if (typeof window === 'undefined') return Promise.reject(new Error('No window'));
  if (window.YT && window.YT.Player) return Promise.resolve(window.YT);
  if (ytApiPromise) return ytApiPromise;

  ytApiPromise = new Promise((resolve) => {
    const prevReady = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      if (typeof prevReady === 'function') prevReady();
      resolve(window.YT);
    };

    const existing = document.querySelector('script[src="https://www.youtube.com/iframe_api"]');
    if (!existing) {
      const tag = document.createElement('script');
      tag.src = 'https://www.youtube.com/iframe_api';
      document.head.appendChild(tag);
    }
  });

  return ytApiPromise;
}

function formatTime(sec) {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
}

export default function MusicDock() {
  const [filter, setFilter] = useState('All');
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const [progress, setProgress] = useState({ current: 0, duration: FULL_TRACKS[0].durationSec });
  const [playbackNote, setPlaybackNote] = useState(null);

  const playerSlotRef = useRef(null);
  const playerRef = useRef(null);
  const activeIndexRef = useRef(0);
  const pendingPlayRef = useRef(false);

  useEffect(() => {
    activeIndexRef.current = activeIndex;
  }, [activeIndex]);

  const currentTrack = FULL_TRACKS[activeIndex] || FULL_TRACKS[0];
  const visibleTracks =
    filter === 'All'
      ? FULL_TRACKS
      : FULL_TRACKS.filter((t) => t.filterGroups.includes(filter));

  const playIndex = useCallback((idx) => {
    const bounded = (idx + FULL_TRACKS.length) % FULL_TRACKS.length;
    const nextTrack = FULL_TRACKS[bounded];
    activeIndexRef.current = bounded;
    setActiveIndex(bounded);
    setPlaybackNote(null);
    setProgress({ current: 0, duration: nextTrack.durationSec });

    const player = playerRef.current;
    if (player && typeof player.loadVideoById === 'function') {
      player.loadVideoById(nextTrack.videoId);
      setIsPlaying(true);
    } else {
      pendingPlayRef.current = true;
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    let ytInstance = null;

    loadYouTubeIframeAPI().then((YT) => {
      if (cancelled || !playerSlotRef.current) return;

      const mountEl = document.createElement('div');
      playerSlotRef.current.innerHTML = '';
      playerSlotRef.current.appendChild(mountEl);

      ytInstance = new YT.Player(mountEl, {
        width: '240',
        height: '135',
        videoId: FULL_TRACKS[activeIndexRef.current].videoId,
        playerVars: {
          autoplay: 0,
          controls: 0,
          rel: 0,
          modestbranding: 1,
          playsinline: 1,
          origin: window.location.origin,
        },
        events: {
          onReady: () => {
            if (cancelled) return;
            playerRef.current = ytInstance;
            setIsReady(true);
            if (pendingPlayRef.current) {
              pendingPlayRef.current = false;
              ytInstance.playVideo();
            }
          },
          onStateChange: (event) => {
            if (cancelled) return;
            const code = event.data;
            if (code === YT.PlayerState.PLAYING) {
              setIsPlaying(true);
              setPlaybackNote(null);
              const d = ytInstance.getDuration();
              if (Number.isFinite(d) && d > 0) {
                setProgress((prev) => ({ ...prev, duration: d }));
              }
            } else if (code === YT.PlayerState.PAUSED) {
              setIsPlaying(false);
            } else if (code === YT.PlayerState.ENDED) {
              playIndex(activeIndexRef.current + 1);
            }
          },
          onError: () => {
            if (cancelled) return;
            setPlaybackNote('Skipped blocked stream. Advancing next.');
            playIndex(activeIndexRef.current + 1);
          },
        },
      });
    });

    return () => {
      cancelled = true;
      if (ytInstance && typeof ytInstance.destroy === 'function') {
        ytInstance.destroy();
      }
      playerRef.current = null;
    };
  }, [playIndex]);

  useEffect(() => {
    if (!isPlaying) return undefined;

    const timer = setInterval(() => {
      const p = playerRef.current;
      if (!p || typeof p.getCurrentTime !== 'function') return;
      const cur = p.getCurrentTime() || 0;
      const dur = p.getDuration() || FULL_TRACKS[activeIndexRef.current].durationSec;
      setProgress({ current: cur, duration: dur });
    }, 300);

    return () => clearInterval(timer);
  }, [isPlaying]);

  useEffect(() => {
    const p = playerRef.current;
    if (!p || typeof p.mute !== 'function') return;
    if (isMuted) {
      p.mute();
    } else {
      p.unMute();
    }
  }, [isMuted]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  const togglePlay = () => {
    const p = playerRef.current;
    if (!p || !isReady) {
      pendingPlayRef.current = true;
      return;
    }
    if (isPlaying) {
      p.pauseVideo();
      setIsPlaying(false);
    } else {
      p.playVideo();
      setIsPlaying(true);
    }
  };

  const handleSeek = (e) => {
    const p = playerRef.current;
    if (!p || typeof p.seekTo !== 'function' || !progress.duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const targetSec = ratio * progress.duration;
    p.seekTo(targetSec, true);
    setProgress((prev) => ({ ...prev, current: targetSec }));
  };

  const progressPct =
    progress.duration > 0 ? Math.min(100, (progress.current / progress.duration) * 100) : 0;

  return (
    <div className="music-dock-wrap no-print">
      {/* Viewport-active hidden audio host for official full-song YouTube streams */}
      <div ref={playerSlotRef} className="music-dock-yt-host" aria-hidden="true" />

      {isOpen && (
        <div
          className="music-dock-panel"
          role="dialog"
          aria-modal="false"
          aria-label="Full Song Audio Player for Lana Del Rey and The Weeknd"
        >
          <div className="music-dock-head">
            <div>
              <strong>Audio Deck</strong>
              <span className="caption-4">Full Tracks · Lana Del Rey · The Weeknd</span>
            </div>
            <button
              type="button"
              className="music-dock-icon-btn"
              onClick={() => setIsOpen(false)}
              aria-label="Close music player"
            >
              <X size={16} weight="regular" aria-hidden="true" />
            </button>
          </div>

          <div className="music-dock-now">
            <img
              src={currentTrack.artwork}
              alt={`${currentTrack.title} cover artwork`}
              className="music-dock-cover"
            />
            <div className="music-dock-meta">
              <span className="title-4 music-dock-title">{currentTrack.title}</span>
              <span className="caption-2 music-dock-artist">{currentTrack.artist}</span>
              <div
                className="music-dock-seek"
                role="slider"
                tabIndex={0}
                aria-label="Track progress"
                aria-valuemin={0}
                aria-valuemax={Math.round(progress.duration)}
                aria-valuenow={Math.round(progress.current)}
                onClick={handleSeek}
              >
                <span className="music-dock-seek__fill" style={{ width: `${progressPct}%` }} />
              </div>
              <div className="music-dock-times caption-5">
                <span>{formatTime(progress.current)}</span>
                <span>{formatTime(progress.duration)}</span>
              </div>
            </div>
          </div>

          <div className="music-dock-controls">
            <button
              type="button"
              className="music-dock-ctrl-btn"
              onClick={() => playIndex(activeIndex - 1)}
              aria-label="Previous track"
            >
              <SkipBack size={16} weight="regular" aria-hidden="true" />
            </button>

            <button
              type="button"
              className="music-dock-play-btn"
              onClick={togglePlay}
              aria-label={isPlaying ? 'Pause track' : 'Play full track'}
            >
              {isPlaying ? (
                <Pause size={16} weight="fill" aria-hidden="true" />
              ) : (
                <Play size={16} weight="fill" aria-hidden="true" />
              )}
              <span>{isPlaying ? 'Pause' : 'Play Full Song'}</span>
            </button>

            <button
              type="button"
              className="music-dock-ctrl-btn"
              onClick={() => playIndex(activeIndex + 1)}
              aria-label="Next track"
            >
              <SkipForward size={16} weight="regular" aria-hidden="true" />
            </button>

            <button
              type="button"
              className="music-dock-ctrl-btn"
              onClick={() => setIsMuted((m) => !m)}
              aria-label={isMuted ? 'Unmute audio' : 'Mute audio'}
            >
              {isMuted ? (
                <SpeakerSlash size={16} weight="regular" aria-hidden="true" />
              ) : (
                <SpeakerHigh size={16} weight="regular" aria-hidden="true" />
              )}
            </button>
          </div>

          {playbackNote && <div className="music-dock-error caption-5">{playbackNote}</div>}

          <div className="music-dock-filters" role="tablist" aria-label="Filter artist">
            {FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                role="tab"
                aria-selected={filter === f}
                className={`music-dock-filter-btn button-xsm ${filter === f ? 'is-active' : ''}`}
                onClick={() => setFilter(f)}
              >
                {f}
              </button>
            ))}
          </div>

          <div className="music-dock-list" data-lenis-prevent>
            {visibleTracks.map((track) => {
              const globalIdx = FULL_TRACKS.findIndex((t) => t.id === track.id);
              const isCurrent = globalIdx === activeIndex;
              return (
                <button
                  key={track.id}
                  type="button"
                  className={`music-dock-row ${isCurrent ? 'is-current' : ''}`}
                  onClick={() => playIndex(globalIdx)}
                >
                  <div className="music-dock-row__info">
                    <span className="body-5 music-dock-row__title">{track.title}</span>
                    <span className="caption-5 music-dock-row__artist">{track.artist}</span>
                  </div>
                  <span className="caption-4">
                    {isCurrent && isPlaying ? 'Playing' : formatTime(track.durationSec)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      <div className="music-dock-pill-group">
        <button
          type="button"
          className={`music-dock-quickplay ${isPlaying ? 'is-playing' : ''}`}
          onClick={togglePlay}
          aria-label={isPlaying ? `Pause ${currentTrack.title}` : `Play ${currentTrack.title}`}
          title={isPlaying ? `Pause ${currentTrack.title}` : `Play ${currentTrack.title}`}
        >
          {isPlaying ? (
            <Pause size={14} weight="fill" aria-hidden="true" />
          ) : (
            <Play size={14} weight="fill" aria-hidden="true" />
          )}
        </button>

        <button
          type="button"
          className={`music-dock-trigger ${isOpen ? 'is-open' : ''}`}
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-label="Open Lana Del Rey and The Weeknd full song player"
        >
          <MusicNotes size={16} weight="regular" aria-hidden="true" />
          <span className="music-dock-trigger__label">
            {isPlaying ? currentTrack.title : 'Sounds'}
          </span>
        </button>
      </div>
    </div>
  );
}
