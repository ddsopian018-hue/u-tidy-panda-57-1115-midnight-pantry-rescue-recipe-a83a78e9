/* Midnight Pantry Rescue v3: bottom-of-the-bag chip tortilla.
   Changed hinge vs v1/v2: no noodles, no skillet mash — crushed
   potato-chip scraps rehydrated in egg, pan-set and flipped like a
   Spanish tortilla, so the crisps become the potato. */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const card = [
  "CRISPY CHIP TORTILLA — bottom-of-the-bag rescue",
  "Serves 1 · 20cm nonstick pan + a plate that fits over it.",
  "120g crushed salted potato chips, 3 eggs (150g), 60g frozen peas, 40g grated cheese ends, 30g sliced onion, 1 tsp smoked paprika, 15ml olive oil, lemon wedge.",
  "1) Whisk eggs+paprika 30s, no white streaks. Fold in chips, peas, onion, cheese; rest 5 min. QC: chips bend floppy, not mush.",
  "2) Heat oil on medium 90s until it shimmers like water. Add mix, press flat, cook 4 min. QC: edges matte and lifting, centre glossy-jiggly, underside deep gold when peeked.",
  "3) Slide onto plate, flip back in, cook 2 min. QC: faintly crackly sound, springs back when pressed, no wet squelch.",
  "Rest 2 min, wedge it, squeeze lemon. Lacy edges, jammy middle, sweet peas.",
  "Swaps: tortilla chips for chips; sweetcorn for peas; feta for cheese ends.",
  "Pro tip: NO added salt — chips + cheese did it. Lemon is the seasoning that wakes it up.",
].join("\n");

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), card + "\n");
console.log(`entry.txt written: ${card.length} chars`);
