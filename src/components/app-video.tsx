import { useState } from 'react';

// The LeNou AI YouTube Short (owner 10/12/2026). Nothing loads from YouTube until the visitor taps Play,
// so the page itself still sends no data to anyone; without JavaScript the link opens the video on YouTube.
const VIDEO_ID = 'tQL-4JkjrZc';

export function AppVideo() {
  const [playing, setPlaying] = useState(false);
  return (
    <section className="video wrap" aria-labelledby="video-title">
      <div className="video-copy">
        <p className="eyebrow">See it in action</p>
        <h2 id="video-title" className="display-md">A quick look at LeNou AI.</h2>
        <p>Your day, your money and your assistant, together in one calm place.</p>
        <p className="fine">Playing the video loads it from YouTube.</p>
      </div>
      <div className="video-frame">
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${VIDEO_ID}?autoplay=1&rel=0&playsinline=1`}
            title="LeNou AI video"
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            data-testid="video-player"
          />
        ) : (
          <a
            href={`https://youtube.com/shorts/${VIDEO_ID}`}
            className="video-facade"
            onClick={e => { e.preventDefault(); setPlaying(true); }}
            data-testid="button-play-video"
          >
            <span className="video-play" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="30" height="30"><path d="M8 5.5v13l11-6.5z" fill="currentColor" /></svg>
            </span>
            <span className="video-label">Play video</span>
          </a>
        )}
      </div>
    </section>
  );
}
