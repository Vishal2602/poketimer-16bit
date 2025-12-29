# PokeTimer 16-Bit - Architecture

## Tech Stack

| Layer | Technology | Rationale |
|-------|------------|-----------|
| Framework | React 18 | Component-based, fast development |
| Build Tool | Vite | Fast HMR, minimal config |
| Styling | CSS (vanilla) | Pixel art needs precise control |
| Sound | Web Audio API | Native 8-bit sound generation, no deps |
| State | React useState/useEffect | Simple enough, no Redux needed |
| Font | Press Start 2P | Perfect retro Pokemon/Game Boy font |

## Project Structure

```
src/
├── components/
│   ├── PokeTimer.jsx          # Main timer container
│   ├── PixelDisplay.jsx       # Large 16-bit number display
│   ├── HPBar.jsx              # Pokemon HP-style progress bar
│   ├── PokeFrame.jsx          # Pokemon dialogue box frame
│   ├── MenuButton.jsx         # Battle menu style button
│   ├── PixelCompanion.jsx     # Animated Pokemon sprite
│   └── SoundToggle.jsx        # Mute/unmute control
├── hooks/
│   └── useTimer.js            # Timer countdown logic
├── utils/
│   └── sounds.js              # 8-bit sound generation
├── App.jsx                    # Root component
├── App.css                    # Global styles & animations
├── index.css                  # CSS variables & fonts
└── main.jsx                   # Entry point
```

## Component Architecture

```
App
└── PokeTimer
    ├── PokeFrame (main display wrapper)
    │   ├── PixelDisplay (MM:SS countdown)
    │   ├── HPBar (time remaining visual)
    │   └── TimeInput (minutes/seconds setter)
    ├── PokeFrame (controls wrapper)
    │   ├── MenuButton (START)
    │   ├── MenuButton (STOP)
    │   ├── MenuButton (RESET)
    │   └── PresetButtons (5/10/25 min)
    ├── PixelCompanion (animated sprite)
    └── SoundToggle (mute control)
```

## Data Models

### Timer State
```javascript
{
  totalSeconds: 300,        // Total time set (in seconds)
  remainingSeconds: 300,    // Current countdown value
  isRunning: false,         // Timer active state
  isComplete: false,        // Timer finished flag
  isMuted: false            // Sound toggle state
}
```

### Preset Timers
```javascript
const PRESETS = [
  { label: '5 MIN', seconds: 300 },
  { label: '10 MIN', seconds: 600 },
  { label: '25 MIN', seconds: 1500 }
];
```

## Key Implementation Details

### useTimer Hook API
```javascript
const {
  minutes,          // Formatted minutes
  seconds,          // Formatted seconds
  isRunning,        // Currently counting down
  isComplete,       // Timer reached zero
  progress,         // 0-100 percentage remaining
  start,            // Begin countdown
  stop,             // Pause countdown
  reset,            // Reset to totalSeconds
  setTime           // Set new total time
} = useTimer(initialSeconds);
```

### Sound Generation (Web Audio API)
```javascript
// 8-bit sounds via square wave oscillator
playBlip()      // Short beep on button press
playVictory()   // Ascending fanfare on completion

// Uses OscillatorNode with 'square' waveform
// Frequencies: blip ~440Hz, victory ~260-520Hz sequence
```

### Pokemon Color Palette
```css
:root {
  /* Core colors */
  --poke-dark: #1a1c2c;      /* Dark background */
  --poke-light: #f4f4f4;     /* Light text */
  --poke-frame: #5a5a8f;     /* Frame border */
  --poke-frame-light: #8b8fc7; /* Frame highlight */

  /* Accent colors */
  --poke-red: #e63946;       /* Pokemon red */
  --poke-blue: #3a86ff;      /* Pokemon blue */

  /* HP Bar colors */
  --hp-green: #38b000;       /* Healthy */
  --hp-yellow: #ffbe0b;      /* Warning */
  --hp-red: #e63946;         /* Critical */
}
```

### CSS Pixel Art Techniques
```css
/* Crisp pixel scaling for sprites */
image-rendering: pixelated;
image-rendering: crisp-edges;

/* Pokemon frame border effect */
.poke-frame {
  border: 4px solid var(--poke-frame);
  box-shadow:
    inset -4px -4px 0 0 var(--poke-dark),
    inset 4px 4px 0 0 var(--poke-frame-light);
  border-radius: 8px;
}
```

## Animations

### Companion Sprite States
| State | Animation | Duration |
|-------|-----------|----------|
| Idle | 2-frame bounce | 0.6s loop |
| Running | 4-frame excited | 0.4s loop |
| Complete | Jump celebration | 0.8s once |

### Timer Complete Flash
```css
@keyframes flash {
  0%, 100% { opacity: 1; }
  50% { opacity: 0; background: white; }
}
/* Triggers 3x on completion */
```

## Keyboard Shortcuts
| Key | Action |
|-----|--------|
| Space | Start/Stop toggle |
| R | Reset timer |
| M | Mute/unmute sounds |

## Browser Support
- Modern browsers (Chrome, Firefox, Safari, Edge)
- Web Audio API required for sounds
- No IE11 support needed

## Performance Notes
- `setInterval` at 1000ms for timer (not requestAnimationFrame)
- CSS animations for sprites (GPU accelerated)
- Minimal re-renders via proper state structure
