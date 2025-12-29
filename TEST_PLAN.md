# PokeTimer 16-Bit - Test Plan

A comprehensive test plan for the nostalgic Pokemon-style 16-bit pixel art timer. Let's catch 'em all... the bugs, that is!

---

## Test Environment

| Item | Specification |
|------|---------------|
| Framework | React 18 + Vite |
| Test Runner | Vitest (recommended) |
| Component Testing | React Testing Library |
| E2E Testing | Playwright (optional) |
| Browsers | Chrome, Firefox, Safari, Edge |

---

## 1. Unit Tests: `useTimer` Hook

The core timer logic in `src/hooks/useTimer.js` - this is where the magic happens!

### 1.1 Initial State Tests

| Test ID | Test Case | Expected Result | Priority |
|---------|-----------|-----------------|----------|
| UT-001 | Hook initializes with default 300 seconds | `totalSeconds: 300, remainingSeconds: 300` | High |
| UT-002 | Hook initializes with custom value (e.g., 600) | `totalSeconds: 600, remainingSeconds: 600` | High |
| UT-003 | Initial `isRunning` is false | `isRunning: false` | High |
| UT-004 | Initial `isComplete` is false | `isComplete: false` | High |
| UT-005 | Initial progress is 100% | `progress: 100` | Medium |
| UT-006 | Minutes/seconds format correctly for 300s | `minutes: 5, seconds: 0` | High |
| UT-007 | Minutes/seconds format for non-round time (367s) | `minutes: 6, seconds: 7` | Medium |

### 1.2 Timer Control Tests

| Test ID | Test Case | Expected Result | Priority |
|---------|-----------|-----------------|----------|
| UT-010 | `start()` sets `isRunning` to true | Timer begins counting | High |
| UT-011 | `stop()` sets `isRunning` to false | Timer pauses | High |
| UT-012 | `reset()` restores `remainingSeconds` to `totalSeconds` | Time resets to original | High |
| UT-013 | `reset()` clears `isComplete` flag | Ready for new countdown | High |
| UT-014 | `setTime(newSeconds)` updates both total and remaining | New time value set | High |
| UT-015 | `setTime()` stops running timer | Timer pauses on time change | High |
| UT-016 | `toggleRunning()` starts when stopped | Starts countdown | Medium |
| UT-017 | `toggleRunning()` stops when running | Pauses countdown | Medium |
| UT-018 | `clearComplete()` clears completion flag | `isComplete: false` | Medium |

### 1.3 Countdown Logic Tests

| Test ID | Test Case | Expected Result | Priority |
|---------|-----------|-----------------|----------|
| UT-020 | Timer decrements by 1 every second | `remainingSeconds` decreases | Critical |
| UT-021 | Timer stops at 0 | Does not go negative | Critical |
| UT-022 | `isComplete` set to true when timer reaches 0 | Completion triggered | Critical |
| UT-023 | `isRunning` set to false when timer completes | Auto-stops | High |
| UT-024 | Progress updates correctly during countdown | Percentage decreases proportionally | High |
| UT-025 | Interval cleaned up on unmount | No memory leak | High |

### 1.4 Edge Case Tests (Where the Fun Begins!)

| Test ID | Test Case | Expected Result | Priority |
|---------|-----------|-----------------|----------|
| UT-030 | Start with 0 seconds | Cannot start, no action | High |
| UT-031 | Start when already running | No double interval | Critical |
| UT-032 | Stop when already stopped | No error | Medium |
| UT-033 | Reset during active countdown | Stops and resets | High |
| UT-034 | `setTime(0)` edge case | Progress should be 0, cannot start | Medium |
| UT-035 | Rapid start/stop/start toggling | Correct final state | High |
| UT-036 | Very large time value (9999 seconds) | Handles without overflow | Medium |
| UT-037 | `setTime` immediately after `start` | Timer stops, new time set | Medium |
| UT-038 | Multiple resets in quick succession | Single state update | Low |
| UT-039 | Progress calculation with `totalSeconds = 0` | Should return 0, not NaN/Infinity | High |

---

## 2. Unit Tests: Sound Utilities

Testing `src/utils/sounds.js` - making sure those 8-bit bleeps and bloops work!

### 2.1 Sound Function Tests

| Test ID | Test Case | Expected Result | Priority |
|---------|-----------|-----------------|----------|
| SND-001 | `playBlip()` creates oscillator | Audio context created | Medium |
| SND-002 | `playSelect()` plays two-tone sequence | Two tones with 60ms gap | Low |
| SND-003 | `playStart()` plays rising sequence | Three ascending tones | Low |
| SND-004 | `playStop()` plays falling sequence | Two descending tones | Low |
| SND-005 | `playReset()` plays reset sound | Two tones | Low |
| SND-006 | `playVictory()` plays full fanfare | Six-note melody | Medium |
| SND-007 | `playTick()` plays warning tick | Short high beep | Low |
| SND-008 | `playToggle()` plays toggle sound | Single tone | Low |

### 2.2 Error Handling Tests

| Test ID | Test Case | Expected Result | Priority |
|---------|-----------|-----------------|----------|
| SND-010 | AudioContext unavailable | Graceful failure, console.warn | High |
| SND-011 | Multiple rapid sound calls | No crashing/stuttering | Medium |
| SND-012 | Sound plays while previous still playing | Both play (no blocking) | Low |

---

## 3. Component Unit Tests

### 3.1 PixelDisplay Component

| Test ID | Test Case | Expected Result | Priority |
|---------|-----------|-----------------|----------|
| PD-001 | Renders formatted time "05:00" | Two-digit padding works | High |
| PD-002 | Renders "00:00" at zero | Correct zero display | High |
| PD-003 | Single-digit minutes padded | "09:30" not "9:30" | High |
| PD-004 | Single-digit seconds padded | "05:09" not "05:9" | High |
| PD-005 | Colon blinks when `isRunning` | CSS class applied | Medium |
| PD-006 | Shows "TIME'S UP!" when `isComplete` | Message displays | High |
| PD-007 | Complete CSS class applied when done | `pixel-display--complete` | Medium |
| PD-008 | Large minutes (99:59) displays correctly | No overflow | Medium |

### 3.2 HPBar Component

| Test ID | Test Case | Expected Result | Priority |
|---------|-----------|-----------------|----------|
| HP-001 | 100% progress = "high" (green) color | Correct color class | High |
| HP-002 | 61% progress = "high" color | Still green | Medium |
| HP-003 | 60% progress = "medium" (yellow) color | Yellow threshold | High |
| HP-004 | 31% progress = "medium" color | Still yellow | Medium |
| HP-005 | 30% progress = "low" (orange) color | Orange threshold | High |
| HP-006 | 11% progress = "low" color | Still orange | Medium |
| HP-007 | 10% progress = "critical" (red) color | Red threshold | High |
| HP-008 | 0% progress = "critical" color | Red at empty | High |
| HP-009 | Width style matches progress percentage | `width: ${progress}%` | High |
| HP-010 | Percentage text rounded to integer | "45%" not "45.333%" | Medium |
| HP-011 | Animation class when running | `hp-bar__fill--animating` | Low |

### 3.3 MenuButton Component

| Test ID | Test Case | Expected Result | Priority |
|---------|-----------|-----------------|----------|
| MB-001 | Renders children text | Button label visible | High |
| MB-002 | Click handler fires | `onClick` called | High |
| MB-003 | Disabled state prevents click | No handler call | High |
| MB-004 | Variant class applied | `menu-button--${variant}` | Medium |
| MB-005 | Arrow shown by default | Arrow span present | Low |
| MB-006 | Arrow hidden when `showArrow={false}` | No arrow span | Low |
| MB-007 | Custom className merged | Both classes present | Low |
| MB-008 | Disabled attribute set | `disabled="disabled"` | High |

### 3.4 PixelCompanion Component

| Test ID | Test Case | Expected Result | Priority |
|---------|-----------|-----------------|----------|
| PC-001 | Idle animation when not running | `pixel-companion--idle` | Medium |
| PC-002 | Running animation when active | `pixel-companion--running` | Medium |
| PC-003 | Celebrate animation on complete | `pixel-companion--celebrate` | Medium |
| PC-004 | Sparkles shown when complete | 3 sparkle elements | Low |
| PC-005 | No sparkles when not complete | No sparkle elements | Low |
| PC-006 | Sprite structure renders | Body parts present | Low |

### 3.5 SoundToggle Component

| Test ID | Test Case | Expected Result | Priority |
|---------|-----------|-----------------|----------|
| ST-001 | Shows unmuted icon when `isMuted={false}` | Sound on indicator | Medium |
| ST-002 | Shows muted icon when `isMuted={true}` | Sound off indicator | Medium |
| ST-003 | Toggle handler fires on click | `onToggle` called | High |
| ST-004 | Accessible label present | aria-label set | Medium |

---

## 4. Integration Tests: PokeTimer Main Component

Testing the full orchestration in `src/components/PokeTimer.jsx`.

### 4.1 User Flow: Basic Timer Operation

| Test ID | Test Case | Steps | Expected Result | Priority |
|---------|-----------|-------|-----------------|----------|
| INT-001 | Start timer from default | 1. Click START | Timer counts down from 5:00 | Critical |
| INT-002 | Stop running timer | 1. Click START 2. Click STOP | Timer pauses at current time | Critical |
| INT-003 | Reset timer | 1. Click START 2. Wait 3. Click RESET | Timer returns to 5:00 | Critical |
| INT-004 | Complete timer cycle | 1. Set 5 sec 2. Click START 3. Wait | "TIME'S UP!" shows, victory plays | Critical |
| INT-005 | Resume after pause | 1. START 2. STOP 3. START | Continues from paused time | High |

### 4.2 User Flow: Preset Selection

| Test ID | Test Case | Steps | Expected Result | Priority |
|---------|-----------|-------|-----------------|----------|
| INT-010 | Select 5 MIN preset | Click "5 MIN" | Timer shows 05:00 | High |
| INT-011 | Select 10 MIN preset | Click "10 MIN" | Timer shows 10:00 | High |
| INT-012 | Select 25 MIN preset | Click "25 MIN" | Timer shows 25:00 | High |
| INT-013 | Preset disabled while running | 1. START 2. Try preset | Preset buttons disabled | High |
| INT-014 | Change preset clears completion | 1. Complete timer 2. Change preset | `isComplete` cleared | Medium |

### 4.3 User Flow: Keyboard Shortcuts

| Test ID | Test Case | Steps | Expected Result | Priority |
|---------|-----------|-------|-----------------|----------|
| INT-020 | Space starts timer | Press Space when stopped | Timer starts | High |
| INT-021 | Space stops timer | Press Space when running | Timer stops | High |
| INT-022 | Space resets when complete | 1. Complete 2. Press Space | Timer resets | Medium |
| INT-023 | R resets timer | Press R | Timer resets to preset | High |
| INT-024 | M toggles mute | Press M | Sound muted/unmuted | High |
| INT-025 | Shortcuts disabled in input | Focus input, press Space | No timer action | Medium |

### 4.4 User Flow: Sound System

| Test ID | Test Case | Steps | Expected Result | Priority |
|---------|-----------|-------|-----------------|----------|
| INT-030 | Start plays sound | Click START (unmuted) | Rising tone plays | Medium |
| INT-031 | Stop plays sound | Click STOP (unmuted) | Falling tone plays | Medium |
| INT-032 | Reset plays sound | Click RESET (unmuted) | Reset sound plays | Medium |
| INT-033 | Completion plays victory | Timer completes (unmuted) | Fanfare plays | High |
| INT-034 | Muted prevents all sounds | 1. Mute 2. Any action | No sounds play | High |
| INT-035 | Unmute re-enables sounds | 1. Mute 2. Unmute 3. Action | Sound plays | Medium |

### 4.5 User Flow: Visual Feedback

| Test ID | Test Case | Steps | Expected Result | Priority |
|---------|-----------|-------|-----------------|----------|
| INT-040 | HP bar depletes over time | Start timer, observe | Bar width decreases | High |
| INT-041 | HP bar color changes | Watch through thresholds | Green > Yellow > Orange > Red | High |
| INT-042 | Screen flashes on complete | Timer reaches 0 | Flash animation triggers | Medium |
| INT-043 | Companion animates when running | Start timer | Companion bounces | Low |
| INT-044 | Companion celebrates on complete | Timer completes | Celebration + sparkles | Low |
| INT-045 | Colon blinks during countdown | Timer running | Colon animation active | Low |

---

## 5. Edge Cases & Boundary Tests

The good stuff - time to break things!

### 5.1 Timing Edge Cases

| Test ID | Test Case | Steps | Expected Result | Priority |
|---------|-----------|-------|-----------------|----------|
| EDGE-001 | Timer at exactly 0:01 | Set 1 second, start | Counts to 0, completes | High |
| EDGE-002 | Rapid start/stop cycle | Click start/stop 10x quickly | Stable state, no double intervals | Critical |
| EDGE-003 | Reset during last second | Start, wait until 0:01, reset | Properly resets, no race condition | High |
| EDGE-004 | Tab becomes inactive | Start timer, switch tabs | Timer continues accurately | Medium |
| EDGE-005 | Return from sleep | Start timer, close laptop | Timer state consistent | Low |

### 5.2 Interaction Edge Cases

| Test ID | Test Case | Steps | Expected Result | Priority |
|---------|-----------|-------|-----------------|----------|
| EDGE-010 | Click disabled START | Timer running, click START | No action, no sound | High |
| EDGE-011 | Click disabled STOP | Timer stopped, click STOP | No action, no sound | High |
| EDGE-012 | Double-click START | Rapidly double-click START | Single timer starts | High |
| EDGE-013 | Preset change mid-countdown | START, then change preset | Timer stops, new time set | High |
| EDGE-014 | Keyboard while button focused | Focus START, press Space | Only one action triggers | Medium |
| EDGE-015 | Mute toggle during fanfare | Complete timer, quickly mute | Fanfare interrupted cleanly | Low |

### 5.3 Display Edge Cases

| Test ID | Test Case | Steps | Expected Result | Priority |
|---------|-----------|-------|-----------------|----------|
| EDGE-020 | Maximum display time (99:59) | Set 5999 seconds | Displays "99:59" | Medium |
| EDGE-021 | Progress at 0.5% | Timer at 0.5% remaining | Shows "1%" or "0%", not crash | Medium |
| EDGE-022 | HP bar at exactly 60%/30%/10% | Timer at boundaries | Correct color transition | Medium |
| EDGE-023 | Very rapid progress changes | Fast animation test | No jitter or flicker | Low |

### 5.4 Browser/Environment Edge Cases

| Test ID | Test Case | Expected Result | Priority |
|---------|-----------|-----------------|----------|
| EDGE-030 | No Web Audio API support | Graceful degradation, no crash | High |
| EDGE-031 | First sound blocked by autoplay | User interaction unblocks audio | Medium |
| EDGE-032 | Reduced motion preference | Animations disabled/reduced | Medium |
| EDGE-033 | High contrast mode | UI remains usable | Low |
| EDGE-034 | Browser zoom (50% - 200%) | Layout doesn't break | Medium |

---

## 6. User Acceptance Criteria

The "Does it feel like Pokemon?" checklist.

### 6.1 Visual UAC

| UAC ID | Criteria | Pass/Fail |
|--------|----------|-----------|
| UAC-V01 | Timer display uses pixel font (Press Start 2P) | |
| UAC-V02 | HP bar visually resembles Pokemon battle HP | |
| UAC-V03 | Frame borders have chunky pixel aesthetic | |
| UAC-V04 | Color palette matches Game Boy Color era | |
| UAC-V05 | No anti-aliasing on pixel elements | |
| UAC-V06 | Drop shadows are hard-edged (no blur) | |
| UAC-V07 | Companion sprite reads as Pokemon-style character | |
| UAC-V08 | "TIME'S UP!" displays in dialogue box style | |
| UAC-V09 | Screen flash effect evokes battle hit animation | |
| UAC-V10 | Overall impression: "This feels like a Game Boy!" | |

### 6.2 Audio UAC

| UAC ID | Criteria | Pass/Fail |
|--------|----------|-----------|
| UAC-A01 | Button sounds are 8-bit square wave | |
| UAC-A02 | Victory fanfare sounds like Pokemon victory | |
| UAC-A03 | Sound toggle works and persists | |
| UAC-A04 | No audio pops or clicks | |
| UAC-A05 | Sounds are appropriately quiet (not jarring) | |

### 6.3 Interaction UAC

| UAC ID | Criteria | Pass/Fail |
|--------|----------|-----------|
| UAC-I01 | All buttons provide visual feedback on hover | |
| UAC-I02 | Active button state shows press effect | |
| UAC-I03 | Disabled buttons are visibly different | |
| UAC-I04 | Keyboard shortcuts work as documented | |
| UAC-I05 | Focus states are visible for accessibility | |
| UAC-I06 | Preset selection is clear and responsive | |

### 6.4 Functional UAC

| UAC ID | Criteria | Pass/Fail |
|--------|----------|-----------|
| UAC-F01 | Timer counts down accurately (±1 second over 5 minutes) | |
| UAC-F02 | HP bar percentage matches time remaining | |
| UAC-F03 | Completion triggers all celebration elements | |
| UAC-F04 | Reset fully restores timer to initial state | |
| UAC-F05 | Can complete multiple timer cycles without issues | |
| UAC-F06 | Works on Chrome, Firefox, Safari, Edge | |

---

## 7. Regression Test Suite

Minimum tests to run before any release.

### 7.1 Smoke Tests (Run Every Build)

1. [ ] Timer starts and counts down
2. [ ] Timer stops when STOP clicked
3. [ ] Timer resets to preset value
4. [ ] Timer completes and shows "TIME'S UP!"
5. [ ] Sound toggle mutes/unmutes
6. [ ] All three presets work
7. [ ] Keyboard shortcuts (Space, R, M) work

### 7.2 Critical Path Tests (Run Before Deploy)

1. [ ] Full 5-minute timer cycle completes correctly
2. [ ] All HP bar color transitions occur at correct thresholds
3. [ ] No console errors during normal operation
4. [ ] Companion animations cycle correctly
5. [ ] Victory fanfare plays on completion
6. [ ] Flash animation triggers on completion
7. [ ] Preset disabled during running timer
8. [ ] Clean tab switching behavior

---

## 8. Test Data

### 8.1 Timer Values for Testing

| Scenario | Seconds | Display |
|----------|---------|---------|
| Default | 300 | 05:00 |
| Quick test | 5 | 00:05 |
| 10 minute preset | 600 | 10:00 |
| 25 minute preset | 1500 | 25:00 |
| HP threshold (60%) | 180 (of 300) | 03:00 |
| HP threshold (30%) | 90 (of 300) | 01:30 |
| HP threshold (10%) | 30 (of 300) | 00:30 |
| Boundary test | 1 | 00:01 |
| Zero edge | 0 | 00:00 |

### 8.2 Browser Test Matrix

| Browser | Version | OS | Status |
|---------|---------|-----|--------|
| Chrome | Latest | Windows/Mac/Linux | |
| Firefox | Latest | Windows/Mac/Linux | |
| Safari | Latest | Mac | |
| Edge | Latest | Windows | |
| Chrome Mobile | Latest | Android | |
| Safari Mobile | Latest | iOS | |

---

## 9. Known Issues & Limitations

Document any discovered issues here:

| Issue | Description | Severity | Workaround |
|-------|-------------|----------|------------|
| - | - | - | - |

---

## 10. Test Execution Notes

### Running Unit Tests
```bash
npm run test          # Run all tests
npm run test:watch    # Watch mode for development
npm run test:coverage # Generate coverage report
```

### Manual Test Checklist
Before marking complete, tester should:
1. Run full smoke test suite
2. Test all keyboard shortcuts
3. Test sound on/off scenarios
4. Verify visual Pokemon aesthetic
5. Check responsive behavior (resize window)
6. Test in at least 2 different browsers

---

*"Gotta test 'em all!"* - PokeTimer QA Team

Test plan created: December 29, 2025
Last updated: December 29, 2025
