# Implementation Plan: "Bet I Can Get You To Say No"

## Overview
Turn the theatrical script into an interactive web experience with the noir aesthetic we created.

## Core Features

### 1. **Opening Scene**
- Full-screen narrator text with fade-in effect
- Voiceover (optional - can use text-to-speech or recorded audio)
- Atmospheric music/sound
- "Begin" button to start

### 2. **Three Doors Choice Screen**
- Visual: Three doors side-by-side with the teal/red aesthetic
- Each door pulses/glows when hovered
- Click to choose
- Smooth transition animation

### 3. **Story Branches**
- Each door leads to its unique narrative
- Text appears with typewriter effect
- Final choice: YES or NO buttons
- Outcome reveals based on choice

### 4. **Closing/Results**
- Final narrator message
- "Play Again" option
- Optional: Track which endings user has discovered (3 doors × 2 outcomes = 6 total endings)

### 5. **Polish**
- Ambient sound design (door creaks, whispers, footsteps)
- Particle effects (dust motes in light, shadows moving)
- Save progress (which endings discovered)
- Share result on social media

## Visual Style

**Color Palette:**
- Background: Deep teal (#0a0f1e, #1a2f2e)
- Accent: Crimson/orange glow (#ff4d00, #ff6b35)
- Text: Off-white (#f5f6ff)
- Shadows: Deep blacks with subtle green tint

**Typography:**
- Title: Bold, theatrical serif
- Narrator: Clean sans-serif, slightly spaced
- Choices: Medium weight, clear hierarchy

**Animations:**
- Door glow: Pulsing opacity
- Text reveal: Typewriter effect
- Transitions: Fade through black
- Hover states: Subtle scale + glow increase

## Technical Stack (Already Set Up)

- **React** - Component structure
- **Tailwind CSS** - Styling with custom teal/red theme
- **Framer Motion** (add it) - Smooth animations
- **React Router** - Navigate between scenes (or use state machine)
- **Howler.js** (add it) - Audio management

## File Structure

```
src/
├── pages/
│   ├── Opening.tsx          # Narrator intro
│   ├── DoorChoice.tsx       # Three doors
│   ├── RedPath.tsx          # Red door story
│   ├── DarkPath.tsx         # Dark door story
│   ├── MirrorPath.tsx       # Mirror door story
│   └── Ending.tsx           # Final reveal
├── components/
│   ├── Door.tsx             # Reusable door component
│   ├── NarratorText.tsx     # Typewriter text
│   ├── ChoiceButton.tsx     # Yes/No buttons
│   └── SceneTransition.tsx  # Fade effects
├── hooks/
│   ├── useTypewriter.ts     # Text animation
│   └── useSound.ts          # Audio helper
├── assets/
│   ├── sounds/
│   │   ├── ambient-drone.mp3
│   │   ├── door-creak.mp3
│   │   └── footsteps.mp3
│   └── door-images/         # Use our generated images
│       ├── red-door.png
│       ├── dark-door.png
│       └── mirror-door.png
└── App.tsx                  # Main game state
```

## Next Steps

1. **Add dependencies:**
   ```bash
   bun add framer-motion howler
   bun add -d @types/howler
   ```

2. **Create game state management:**
   - Track current scene
   - Track which endings discovered
   - Handle choice selection

3. **Build components incrementally:**
   - Start with Opening scene
   - Add DoorChoice
   - Build one complete path first
   - Replicate for other paths

4. **Add audio:**
   - Find/create ambient sounds
   - Implement sound triggers
   - Add subtle audio cues for choices

5. **Polish & test:**
   - Ensure 45-second target timing
   - Test all paths
   - Responsive design
   - Performance optimization

## Deployment

Once complete:
- Update README.md with game description
- Test in Zo preview
- Optional: Publish publicly if you want to share it
