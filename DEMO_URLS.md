# Soroban Demo URLs for Product Presentation

## Overview
Three controlled demo experiences showing the 8-level curriculum with only specific levels active.

## Full 8-Level Curriculum Display

All demos show this complete vision:

1. **Number Reading/Representation** ✓ Implemented
2. **Simple Addition** ✓ Implemented  
3. **5s Complements** (Coming Soon)
4. **10s Complements** (Coming Soon)
5. **Multi-digit Addition** ✓ Implemented
6. **Subtraction** (Coming Soon)
7. **Multiplication** (Coming Soon)
8. **Division** (Coming Soon)

## Demo URLs

### Demo 1 - Number Reading/Representation
**URL**: `?demo=1`

Shows only Level 1 as clickable. Other levels are grayed out.

**What they'll experience:**
- Match 4-digit numbers to soroban representation
- Drag beads to match the target number
- Visual feedback with beads flying to digit counters
- Experience the ST Math-style formative feedback

---

### Demo 2 - Simple Addition  
**URL**: `?demo=2`

Shows only Level 2 as clickable. Other levels are grayed out.

**What they'll experience:**
- Two-number addition problems
- Enter first number on soroban
- Add second number
- See immediate feedback on correctness

---

### Demo 3 - Multi-digit Addition
**URL**: `?demo=5`

Shows only Level 5 as clickable. Other levels are grayed out.

**What they'll experience:**
- 2-digit addition problems (10-99 range)
- 10 chained problems where each sum becomes the next starting number
- Soroban dynamically expands from 2 to 3 rods as sums exceed 99
- Two-step process per problem: first number → second number → sum
- Progressive hints: wrong answer shows soroban value below
- Demonstrates dynamic scaling and progressive complexity

**Note**: There's also a 4-digit version of this available from the main menu (not restricted by demo mode) that works with larger numbers and more complex carrying.

---

### Demo 4 - Multiplication (Symbolic)
**URL**: `?demo=7`

Shows only Level 7 as clickable. Other levels are grayed out.

**What they'll experience:**
- Step-by-step symbolic multiplication (2×2 digits)
- Traditional soroban multiplication method
- Place value understanding through direct manipulation
- Progressive problem solving

---

## Special Links (Not for Presentation Flow)

### Area Model Multiplication (Direct Link for Presenter Only)
**URL**: `?area=multiplication`

Bypasses the menu and goes directly to the area model multiplication.

**What it shows:**
- Visual area model representation
- Mini sorobans for each place value cell
- Connection between area model and soroban calculation
- Great for discussing conceptual understanding vs procedural fluency

**Usage**: Keep this link handy during Q&A or discussion to show the conceptual foundation behind the symbolic approach.

---

## Using with Interactive Presentations Tool

1. **Upload the `dist` folder** to your presentations server
2. **Create three web-link activities** in your presentation:
   - Activity 1: URL = `https://[your-server]/soroban/?demo=1`
   - Activity 2: URL = `https://[your-server]/soroban/?demo=2`
   - Activity 3: URL = `https://[your-server]/soroban/?demo=5`
3. **Display mode**: "click-to-open" so team members can try it on their devices

## Presentation Flow Suggestion

**Slide 1**: Overview
- "We're building a soroban learning curriculum with 8 core levels"
- Show the full menu (all 8 levels) on screen
- "Today you'll try 3 of the implemented levels"

**Slide 2**: Number Reading/Representation
- Launch demo 1
- Let team try it (2-3 minutes)
- Discuss: "This builds basic soroban literacy"

**Slide 3**: Simple Addition
- Launch demo 2  
- Let team try it (2-3 minutes)
- Discuss: "Introduces multi-step problem solving"

**Slide 4**: Multi-digit Addition
- Launch demo 3
- Let team try it (2-3 minutes)
- Discuss: "Scales to real-world calculations"

**Slide 5**: Vision
- Return to full menu view
- "Levels 3-4 (complements) teach mental calculation shortcuts"
- "Levels 6-8 complete the four operations"
- Show timeline/roadmap

## Technical Notes

- No backend required - fully static build
- Works on mobile and desktop
- Haptic feedback works on physical iOS devices only
- Each demo is isolated - refreshing returns to the restricted menu
