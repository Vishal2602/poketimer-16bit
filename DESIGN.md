# PokeTimer 16-Bit - Design System

A pixel-perfect design system inspired by Pokemon Red/Blue/Yellow era Game Boy games. Every element should feel like it came straight from a 1996 cartridge.

---

## 1. Color Palette

### Primary Palette (Game Boy Color Inspired)
Based on the original Pokemon UI colors with that classic LCD feel.

| Name | Hex | Usage |
|------|-----|-------|
| **Poke-Black** | `#1a1c2c` | Text, darkest borders, shadows |
| **Poke-Navy** | `#5d275d` | Secondary borders, accents |
| **Poke-Red** | `#b13e53` | HP bar low, alerts, danger states |
| **Poke-Orange** | `#ef7d57` | HP bar medium, hover states |
| **Poke-Yellow** | `#ffcd75` | HP bar high, highlights, selection |
| **Poke-Green** | `#38b764` | HP bar full, success, start button |
| **Poke-Cyan** | `#41a6f6` | Timer display, active states |
| **Poke-Blue** | `#3b5dc9` | Menu backgrounds, primary UI |
| **Poke-White** | `#f4f4f4` | Text on dark, lightest elements |
| **Poke-Cream** | `#ead4aa` | Dialogue box backgrounds |

### HP Bar Gradient System
```
100% - 60%  : Poke-Green (#38b764)
59% - 30%   : Poke-Yellow (#ffcd75)
29% - 10%   : Poke-Orange (#ef7d57)
Below 10%   : Poke-Red (#b13e53) + flashing
```

### Background Palette
| Name | Hex | Usage |
|------|-----|-------|
| **Screen-BG** | `#1a1c2c` | Main app background |
| **Panel-BG** | `#262b44` | Raised panel backgrounds |
| **TextBox-BG** | `#ead4aa` | Pokemon dialogue box fill |
| **TextBox-Border** | `#3b5dc9` | Classic blue border |

---

## 2. Typography

### Primary Font
**Press Start 2P** (Google Fonts)
- The quintessential 8-bit/16-bit pixel font
- Used for ALL text in the app for consistency
- URL: `https://fonts.google.com/specimen/Press+Start+2P`

### Font Sizes (Pixel-Perfect Scale)
Keep sizes divisible by 8 for crisp pixel rendering:

| Element | Size | Line Height |
|---------|------|-------------|
| Timer Display | `48px` | 1.2 |
| Section Headers | `16px` | 1.4 |
| Button Text | `12px` | 1.3 |
| Small Labels | `8px` | 1.5 |

### Text Styles
```css
/* All text */
font-family: 'Press Start 2P', cursive;
text-rendering: optimizeSpeed;
-webkit-font-smoothing: none;

/* Timer digits */
.timer-display {
  font-size: 48px;
  color: #f4f4f4;
  text-shadow:
    4px 4px 0 #1a1c2c,
    -2px -2px 0 #41a6f6;
  letter-spacing: 8px;
}

/* Button labels */
.button-text {
  font-size: 12px;
  color: #1a1c2c;
  text-transform: uppercase;
}
```

---

## 3. Component Styles

### Pokemon Text Box Frame
The iconic dialogue box with chunky pixel borders.

```
Visual Structure:
┌────────────────────────────────────────┐
│  ╔══════════════════════════════════╗  │
│  ║                                  ║  │
│  ║    [ CONTENT AREA ]              ║  │
│  ║                                  ║  │
│  ╚══════════════════════════════════╝  │
└────────────────────────────────────────┘
```

```css
.poke-textbox {
  background: #ead4aa;
  border: 4px solid #1a1c2c;
  border-radius: 0;  /* No rounding - pixel perfect */
  box-shadow:
    inset 4px 4px 0 #f4f4f4,
    inset -4px -4px 0 #8b8b8b,
    8px 8px 0 rgba(0,0,0,0.3);
  padding: 16px;
  image-rendering: pixelated;
}

.poke-textbox::before {
  /* Inner border effect */
  content: '';
  position: absolute;
  inset: 6px;
  border: 4px solid #3b5dc9;
}
```

### HP Bar Progress Indicator
Classic Pokemon battle HP bar style.

```
Visual Structure:
HP ▓▓▓▓▓▓▓▓▓▓▓▓░░░░░░░░  45%
   [========           ]
```

```css
.hp-bar-container {
  background: #1a1c2c;
  border: 4px solid #f4f4f4;
  height: 24px;
  padding: 4px;
  width: 100%;
}

.hp-bar-fill {
  height: 100%;
  transition: width 0.3s steps(10);
  image-rendering: pixelated;
}

/* HP color states */
.hp-bar-fill.high    { background: #38b764; }
.hp-bar-fill.medium  { background: #ffcd75; }
.hp-bar-fill.low     { background: #ef7d57; }
.hp-bar-fill.critical {
  background: #b13e53;
  animation: hp-flash 0.5s steps(2) infinite;
}
```

### Battle Menu Buttons
Pokemon menu-style selection buttons.

```
Visual Structure (Normal):
┌──────────────────┐
│ ► START          │
└──────────────────┘

Visual Structure (Selected):
┏━━━━━━━━━━━━━━━━━━┓
┃ ► START          ┃
┗━━━━━━━━━━━━━━━━━━┛
```

```css
.poke-button {
  background: #ead4aa;
  border: 4px solid #1a1c2c;
  padding: 12px 24px;
  font-family: 'Press Start 2P', cursive;
  font-size: 12px;
  color: #1a1c2c;
  cursor: pointer;
  position: relative;
  transition: transform 0.1s steps(2);
}

.poke-button:hover {
  background: #ffcd75;
  transform: translate(-2px, -2px);
  box-shadow: 4px 4px 0 #1a1c2c;
}

.poke-button:active {
  transform: translate(2px, 2px);
  box-shadow: none;
}

/* Selection arrow indicator */
.poke-button::before {
  content: '►';
  position: absolute;
  left: 8px;
  opacity: 0;
  transition: opacity 0.1s;
}

.poke-button:hover::before,
.poke-button:focus::before {
  opacity: 1;
}
```

### Timer Display Component
Large pixel digits in center focus.

```css
.timer-display-container {
  background: #262b44;
  border: 8px solid #1a1c2c;
  box-shadow:
    inset 4px 4px 0 #3b5dc9,
    inset -4px -4px 0 #1a1c2c,
    0 8px 0 #0f0f0f;
  padding: 32px 48px;
  text-align: center;
}

.timer-digits {
  font-size: 48px;
  color: #41a6f6;
  text-shadow:
    0 0 20px rgba(65, 166, 246, 0.5),
    4px 4px 0 #1a1c2c;
  letter-spacing: 8px;
  font-variant-numeric: tabular-nums;
}

/* Colon separator blink */
.timer-colon {
  animation: colon-blink 1s steps(2) infinite;
}

@keyframes colon-blink {
  50% { opacity: 0.3; }
}
```

### Preset Timer Pills
Quick-select time options.

```css
.preset-button {
  background: #3b5dc9;
  border: 3px solid #1a1c2c;
  color: #f4f4f4;
  padding: 8px 16px;
  font-size: 10px;
  margin: 4px;
}

.preset-button:hover {
  background: #41a6f6;
}

.preset-button.selected {
  background: #38b764;
  box-shadow: inset 0 0 0 2px #f4f4f4;
}
```

---

## 4. Layout Patterns

### Main App Layout
Centered, compact - like a Game Boy screen.

```
┌─────────────────────────────────────────────────────┐
│                    POKETIMER                         │
│                                                     │
│   ┌───────────────────────────────────────────┐     │
│   │                                           │     │
│   │            ██  05:00  ██                  │     │
│   │                                           │     │
│   │   HP ████████████████░░░░░░░░░░░░░░░░    │     │
│   │                                           │     │
│   └───────────────────────────────────────────┘     │
│                                                     │
│   ┌─────────────────────────────────────────────┐   │
│   │   [5 MIN]   [10 MIN]   [25 MIN]             │   │
│   └─────────────────────────────────────────────┘   │
│                                                     │
│   ┌─────────┐  ┌─────────┐  ┌─────────┐            │
│   │► START  │  │  STOP   │  │  RESET  │  [Sprite] │
│   └─────────┘  └─────────┘  └─────────┘            │
│                                                     │
│                     [🔊]                            │
│                                                     │
└─────────────────────────────────────────────────────┘
```

### Spacing System (8px Grid)
All spacing uses multiples of 8 for pixel-perfect alignment:

| Token | Value | Usage |
|-------|-------|-------|
| `--space-xs` | `8px` | Tight gaps, icon margins |
| `--space-sm` | `16px` | Button padding, small gaps |
| `--space-md` | `24px` | Section padding |
| `--space-lg` | `32px` | Major sections |
| `--space-xl` | `48px` | Container padding |

### Container Constraints
```css
.app-container {
  max-width: 480px;  /* Game Boy-ish proportions */
  margin: 0 auto;
  padding: 24px;
  min-height: 100vh;
  background: #1a1c2c;
}
```

---

## 5. Special Visual Effects

### Screen Flash (Timer Complete)
Like getting hit in a Pokemon battle.

```css
@keyframes screen-flash {
  0%, 100% { background: #1a1c2c; }
  10%, 30%, 50%, 70% { background: #f4f4f4; }
  20%, 40%, 60%, 80% { background: #b13e53; }
}

.flash-active {
  animation: screen-flash 0.8s steps(1);
}
```

### Victory Celebration
Stars/sparkles burst animation.

```css
@keyframes sparkle-burst {
  0% {
    transform: scale(0) rotate(0deg);
    opacity: 1;
  }
  50% {
    transform: scale(1.5) rotate(180deg);
    opacity: 1;
  }
  100% {
    transform: scale(0) rotate(360deg);
    opacity: 0;
  }
}
```

### Pixel Companion Animations

**Idle Bounce (while timer runs):**
```css
@keyframes idle-bounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-8px); }
}

.companion-idle {
  animation: idle-bounce 0.6s steps(2) infinite;
}
```

**Celebration (timer complete):**
```css
@keyframes celebrate {
  0%, 100% { transform: translateY(0) rotate(0deg); }
  25% { transform: translateY(-16px) rotate(-10deg); }
  50% { transform: translateY(-8px) rotate(0deg); }
  75% { transform: translateY(-16px) rotate(10deg); }
}

.companion-celebrate {
  animation: celebrate 0.5s steps(4) infinite;
}
```

### Button Press Effect
Satisfying click feedback.

```css
.poke-button:active {
  transform: scale(0.95) translateY(2px);
  filter: brightness(0.9);
}
```

### Selection Cursor Animation
The classic blinking arrow.

```css
@keyframes cursor-blink {
  0%, 100% { opacity: 1; }
  50% { opacity: 0; }
}

.selection-cursor {
  animation: cursor-blink 0.8s steps(2) infinite;
}
```

---

## 6. Pixel Art Rendering Rules

### Image Rendering
All sprites and pixel art must use:
```css
image-rendering: pixelated;
image-rendering: crisp-edges; /* Firefox fallback */
```

### No Anti-Aliasing
Disable smoothing everywhere:
```css
* {
  -webkit-font-smoothing: none;
  -moz-osx-font-smoothing: unset;
}
```

### Border Radius
Always `0` - no rounded corners allowed. This is pixel art.

### Shadows
Use hard-edged box shadows only:
```css
/* Good - chunky pixel shadow */
box-shadow: 4px 4px 0 #1a1c2c;

/* Bad - soft blur */
box-shadow: 4px 4px 8px rgba(0,0,0,0.3);
```

---

## 7. Responsive Behavior

Keep the retro feel at all sizes:

```css
/* Mobile (default) */
.timer-digits { font-size: 32px; }
.app-container { padding: 16px; }

/* Tablet+ */
@media (min-width: 480px) {
  .timer-digits { font-size: 48px; }
  .app-container { padding: 24px; }
}

/* Desktop */
@media (min-width: 768px) {
  .timer-digits { font-size: 56px; }
}
```

---

## 8. Sound Design Notes

Visual cues should accompany sounds:

| Action | Sound | Visual |
|--------|-------|--------|
| Button press | Short blip | Button sink + flash |
| Timer start | Rising tone | Green flash on timer |
| Timer complete | Victory fanfare | Screen flash + "TIME'S UP!" box |
| Button hover | Subtle tick | Highlight + cursor appear |

---

## 9. Accessibility Considerations

Even retro can be accessible:

- **Focus states**: Visible 4px outline in Poke-Yellow
- **Keyboard nav**: All buttons reachable via Tab
- **Color contrast**: All text meets 4.5:1 minimum
- **Motion**: Respect `prefers-reduced-motion` for animations
- **Screen readers**: Proper ARIA labels on timer status

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

## 10. Asset Specifications

### Companion Sprite
- Size: 64x64 pixels (displayed at 64x64 or 128x128)
- Format: PNG with transparency
- Frames: 2-4 frames per animation state
- Style: Classic Pokemon sprite aesthetic (Gen 1-2 era)

### Sound Files
- Format: MP3 or WAV
- Duration: < 1 second for blips, < 3 seconds for victory
- Style: Chiptune/8-bit square wave tones

---

*This design system captures the nostalgic magic of classic Pokemon games while building a functional, delightful timer experience. Every pixel counts.*
