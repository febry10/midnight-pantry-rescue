// Midnight Pantry Rescue Recipe Cards — make.fun entry.
// A Node 22 program (stdlib only, no network) that writes one recipe
// card to /output/entry.txt. The card is fixed and deterministic:
// a real late-night dish from universal pantry staples, with exact
// ratios, a step-by-step method and one non-obvious pro tip.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CARD = `Midnight Garlic-Butter Soy Noodles
Serves 1 · 10 minutes · 1 pot + 1 pan

Ingredients
- 1 pack instant noodles (85 g), seasoning sachet unused
- 20 g butter
- 3 cloves garlic, thinly sliced
- 1 tbsp soy sauce
- 1/2 tsp sugar
- 1/4 tsp chilli flakes
- 1 egg

Method
1. Boil 250 ml water in a small pot. Add noodles; cook 2 minutes.
2. Meanwhile, fry the egg in a pan over medium heat, 2 minutes, yolk runny. Slide it onto a plate.
3. Melt butter in the same pan over medium heat. Fry garlic 45 seconds until pale gold, not brown.
4. Add soy sauce, sugar and chilli flakes; stir 20 seconds until it bubbles.
5. Drain noodles, saving 3 tbsp of the cooking water. Tip noodles into the pan with the water; toss 1 minute until glossy and coated. Top with the egg and eat at once.

Pro tip: cooking the noodles in only 250 ml water leaves the water starchy, so it thickens the sauce and makes it cling instead of pooling.`;

// Gate: the entry must be 1–1000 UTF-8 characters, not only whitespace.
const chars = [...CARD].length;
if (chars < 1 || chars > 1000 || CARD.trim().length === 0) {
  throw new Error(`entry length ${chars} chars is outside the 1-1000 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), CARD, "utf8");
console.log(`wrote ${chars} chars to ${join(outDir, "entry.txt")}`);
