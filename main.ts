import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const card = `2 A.M. Peanut-Chili Noodle Rescue — serves 1, 8 min, 1 pan

INGREDIENTS
85g instant noodles or spaghetti
2 Tbsp (32g) peanut butter
1 Tbsp soy sauce; 2 tsp rice or black vinegar
1 tsp sugar/honey; 1-2 tsp chili crisp
60g frozen peas/sweetcorn (optional)
1 egg (optional); 120ml noodle water, saved

METHOD
1. Boil noodles in 750ml water, 1 min less than the packet says. Add peas for the last 60 sec. Scoop out 120ml water, then drain.
2. In your eating bowl, whisk peanut butter, soy, vinegar, sugar, chili. Add hot noodle water 1 Tbsp at a time (about 6) until it pours like single cream.
3. Tip noodles in; toss 30 sec. Too thick? Add water 1 Tbsp at a time — coat, don't pool.
4. Optional: fry egg in 1 tsp oil, medium heat, 2 min (set whites, runny yolk); lay on top.

PRO TIP: Build the sauce in the eating bowl — hot starchy water melts peanut butter silky, and saves a pan at 2 a.m.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), card, "utf8");
console.log(card.length);
