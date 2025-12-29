import './PixelDisplay.css';

export function PixelDisplay({ minutes, seconds, isRunning, isComplete }) {
  const formattedMinutes = String(minutes).padStart(2, '0');
  const formattedSeconds = String(seconds).padStart(2, '0');

  return (
    <div className={`pixel-display ${isComplete ? 'pixel-display--complete' : ''}`}>
      <div className="pixel-display__time">
        <span className="pixel-display__digits">{formattedMinutes}</span>
        <span className={`pixel-display__colon ${isRunning ? 'pixel-display__colon--blink' : ''}`}>:</span>
        <span className="pixel-display__digits">{formattedSeconds}</span>
      </div>
      {isComplete && (
        <div className="pixel-display__complete-text">
          TIME'S UP!
        </div>
      )}
    </div>
  );
}
