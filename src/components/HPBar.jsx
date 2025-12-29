import './HPBar.css';

export function HPBar({ progress, isRunning }) {
  // Determine HP color based on percentage
  const getColorClass = () => {
    if (progress > 60) return 'high';
    if (progress > 30) return 'medium';
    if (progress > 10) return 'low';
    return 'critical';
  };

  const colorClass = getColorClass();

  return (
    <div className="hp-bar">
      <span className="hp-bar__label">HP</span>
      <div className="hp-bar__container">
        <div className="hp-bar__track">
          <div
            className={`hp-bar__fill hp-bar__fill--${colorClass} ${isRunning ? 'hp-bar__fill--animating' : ''}`}
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
      <span className="hp-bar__percent">{Math.round(progress)}%</span>
    </div>
  );
}
