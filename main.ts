import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const card = `Crispy Smashed Chickpea & Jammy-Egg Skillet — 1 serving, 12 min

INGREDIENTS
240g chickpeas, drained (400g tin); save 80ml liquid
1 Tbsp each oil, tomato paste; 1 grated garlic clove
1 tsp smoked paprika; 1/2 tsp cumin; pinch chili
200g tinned tomatoes; 1/2 tsp each sugar, salt
1 egg; 1 tsp lemon/vinegar; toast/rice

METHOD
1. 20cm pan, medium-high: oil, chickpeas; smash half with mug. Leave 3 min until undersides deep-gold, edges crisp.
2. Add paste, spices, garlic; fry 60 sec until brick-red, sweet-smelling.
3. Add tomatoes, sugar, salt, 80ml liquid. Simmer 4 min until sauce coats spoon, trail holds 2 sec.
4. Make well, crack in egg, lid on, low 3-4 min: whites opaque, yolk wobbles. Lemon over, serve on toast/rice.

SWAPS: 240g white beans for chickpeas; 80g tuna for egg; 120ml passata + 60ml water for tomatoes.
PRO TIP: Smashed half = crisp edges + creamy centres thickening sauce — one pan, no blender, minimal washing-up.`;

/* v2 changed hinge: smashed-chickpea skillet replaces the v1 peanut-noodle card; trimmed to the 600-950 char card window. */
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), card, "utf8");
console.log(card.length);
