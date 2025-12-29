import { useState, useEffect, useCallback, useRef } from 'react';
import { useTimer } from '../hooks/useTimer';
import { playBlip, playStart, playStop, playReset, playVictory, playToggle } from '../utils/sounds';
import { PokeFrame } from './PokeFrame';
import { PixelDisplay } from './PixelDisplay';
import { HPBar } from './HPBar';
import { MenuButton } from './MenuButton';
import { PixelCompanion } from './PixelCompanion';
import { SoundToggle } from './SoundToggle';
import './PokeTimer.css';

const PRESETS = [
  { label: '5 MIN', seconds: 300 },
  { label: '10 MIN', seconds: 600 },
  { label: '25 MIN', seconds: 1500 },
];

export function PokeTimer() {
  const [isMuted, setIsMuted] = useState(false);
  const [selectedPreset, setSelectedPreset] = useState(0);
  const [isFlashing, setIsFlashing] = useState(false);

  const {
    minutes,
    seconds,
    isRunning,
    isComplete,
    progress,
    start,
    stop,
    reset,
    setTime,
    clearComplete,
  } = useTimer(300);

  // Refs to track current state for keyboard handlers
  const isMutedRef = useRef(isMuted);
  useEffect(() => { isMutedRef.current = isMuted; }, [isMuted]);

  // Play sound helper
  const playSound = useCallback((soundFn) => {
    if (!isMutedRef.current) {
      soundFn();
    }
  }, []);

  // Handle timer completion
  useEffect(() => {
    if (isComplete) {
      if (!isMutedRef.current) {
        playVictory();
      }
      setIsFlashing(true);
      const timeout = setTimeout(() => setIsFlashing(false), 800);
      return () => clearTimeout(timeout);
    }
  }, [isComplete]);

  const handleStart = useCallback(() => {
    playSound(playStart);
    start();
  }, [playSound, start]);

  const handleStop = useCallback(() => {
    playSound(playStop);
    stop();
  }, [playSound, stop]);

  const handleReset = useCallback(() => {
    playSound(playReset);
    clearComplete();
    reset();
  }, [playSound, clearComplete, reset]);

  const handleToggle = useCallback(() => {
    if (isRunning) {
      handleStop();
    } else {
      handleStart();
    }
  }, [isRunning, handleStop, handleStart]);

  const handlePreset = useCallback((index) => {
    playSound(playBlip);
    setSelectedPreset(index);
    setTime(PRESETS[index].seconds);
  }, [playSound, setTime]);

  const handleMuteToggle = useCallback(() => {
    if (!isMuted) {
      playToggle();
    }
    setIsMuted(prev => !prev);
    if (isMuted) {
      setTimeout(() => playToggle(), 50);
    }
  }, [isMuted]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.target.tagName === 'INPUT') return;

      switch (e.code) {
        case 'Space':
          e.preventDefault();
          if (isComplete) {
            handleReset();
          } else {
            handleToggle();
          }
          break;
        case 'KeyR':
          e.preventDefault();
          handleReset();
          break;
        case 'KeyM':
          e.preventDefault();
          handleMuteToggle();
          break;
        default:
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isComplete, handleReset, handleToggle, handleMuteToggle]);

  return (
    <div className={`poke-timer ${isFlashing ? 'poke-timer--flash' : ''}`}>
      <header className="poke-timer__header">
        <h1 className="poke-timer__title">POKETIMER</h1>
        <p className="poke-timer__subtitle">16-BIT</p>
      </header>

      <main className="poke-timer__main">
        {/* Main Display */}
        <PokeFrame variant="display" className={isFlashing ? 'poke-frame--flash' : ''}>
          <PixelDisplay
            minutes={minutes}
            seconds={seconds}
            isRunning={isRunning}
            isComplete={isComplete}
          />
          <HPBar progress={progress} isRunning={isRunning} />
        </PokeFrame>

        {/* Preset Buttons */}
        <div className="poke-timer__presets">
          {PRESETS.map((preset, index) => (
            <MenuButton
              key={preset.label}
              variant="preset"
              className={selectedPreset === index ? 'active' : ''}
              onClick={() => handlePreset(index)}
              disabled={isRunning}
            >
              {preset.label}
            </MenuButton>
          ))}
        </div>

        {/* Controls */}
        <div className="poke-timer__controls-row">
          <PokeFrame variant="compact" className="poke-timer__controls-frame">
            <div className="poke-timer__controls">
              <MenuButton
                variant="start"
                onClick={handleStart}
                disabled={isRunning || isComplete}
              >
                START
              </MenuButton>
              <MenuButton
                variant="stop"
                onClick={handleStop}
                disabled={!isRunning}
              >
                STOP
              </MenuButton>
              <MenuButton
                variant="reset"
                onClick={handleReset}
              >
                RESET
              </MenuButton>
            </div>
          </PokeFrame>

          <div className="poke-timer__companion-wrapper">
            <PixelCompanion isRunning={isRunning} isComplete={isComplete} />
          </div>
        </div>

        {/* Sound Toggle */}
        <div className="poke-timer__sound">
          <SoundToggle isMuted={isMuted} onToggle={handleMuteToggle} />
        </div>

        {/* Keyboard Hints */}
        <div className="poke-timer__hints">
          <span className="poke-timer__hint">
            <kbd>SPACE</kbd> Start/Stop
          </span>
          <span className="poke-timer__hint">
            <kbd>R</kbd> Reset
          </span>
          <span className="poke-timer__hint">
            <kbd>M</kbd> Mute
          </span>
        </div>
      </main>
    </div>
  );
}
