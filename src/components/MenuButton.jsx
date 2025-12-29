import './MenuButton.css';

export function MenuButton({
  children,
  onClick,
  variant = 'default',
  disabled = false,
  showArrow = true,
  className = ''
}) {
  return (
    <button
      className={`menu-button menu-button--${variant} ${className}`}
      onClick={onClick}
      disabled={disabled}
    >
      {showArrow && <span className="menu-button__arrow" aria-hidden="true"></span>}
      <span className="menu-button__text">{children}</span>
    </button>
  );
}
