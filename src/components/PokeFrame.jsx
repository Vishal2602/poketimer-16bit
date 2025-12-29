import './PokeFrame.css';

export function PokeFrame({ children, variant = 'default', className = '' }) {
  return (
    <div className={`poke-frame poke-frame--${variant} ${className}`}>
      <div className="poke-frame__inner">
        {children}
      </div>
    </div>
  );
}
