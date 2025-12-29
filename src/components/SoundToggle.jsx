import './SoundToggle.css';

export function SoundToggle({ isMuted, onToggle }) {
  return (
    <button
      className={`sound-toggle ${isMuted ? 'sound-toggle--muted' : ''}`}
      onClick={onToggle}
      aria-label={isMuted ? 'Unmute sounds' : 'Mute sounds'}
      title={isMuted ? 'Unmute (M)' : 'Mute (M)'}
    >
      <span className="sound-toggle__icon" aria-hidden="true">
        {isMuted ? (
          <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
            <path d="M3 9v6h4l5 5V4L7 9H3z"/>
            <path d="M16.5 12l3-3-1.5-1.5-3 3-3-3L10.5 9l3 3-3 3 1.5 1.5 3-3 3 3 1.5-1.5-3-3z"/>
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
            <path d="M3 9v6h4l5 5V4L7 9H3z"/>
            <path d="M14 7.5v9c1.5-1 2.5-2.5 2.5-4.5s-1-3.5-2.5-4.5z"/>
            <path d="M14 3.5v2c3 1 5 3.5 5 6.5s-2 5.5-5 6.5v2c4-1 7-4.5 7-8.5s-3-7.5-7-8.5z"/>
          </svg>
        )}
      </span>
    </button>
  );
}
