import './PixelCompanion.css';

export function PixelCompanion({ isRunning, isComplete }) {
  const getAnimationClass = () => {
    if (isComplete) return 'pixel-companion--celebrate';
    if (isRunning) return 'pixel-companion--running';
    return 'pixel-companion--idle';
  };

  return (
    <div className={`pixel-companion ${getAnimationClass()}`}>
      <div className="pixel-companion__sprite">
        {/* Pixel art Pikachu-style character using CSS */}
        <div className="pixel-companion__body">
          {/* Ears */}
          <div className="pixel-companion__ear pixel-companion__ear--left"></div>
          <div className="pixel-companion__ear pixel-companion__ear--right"></div>
          {/* Head */}
          <div className="pixel-companion__head">
            {/* Eyes */}
            <div className="pixel-companion__eye pixel-companion__eye--left"></div>
            <div className="pixel-companion__eye pixel-companion__eye--right"></div>
            {/* Cheeks */}
            <div className="pixel-companion__cheek pixel-companion__cheek--left"></div>
            <div className="pixel-companion__cheek pixel-companion__cheek--right"></div>
            {/* Mouth */}
            <div className="pixel-companion__mouth"></div>
          </div>
          {/* Body base */}
          <div className="pixel-companion__torso"></div>
        </div>
      </div>
      {isComplete && (
        <div className="pixel-companion__sparkles">
          <span className="pixel-companion__sparkle"></span>
          <span className="pixel-companion__sparkle"></span>
          <span className="pixel-companion__sparkle"></span>
        </div>
      )}
    </div>
  );
}
