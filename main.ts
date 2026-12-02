import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One Pound, One Perfect Banana Cake: a complete classic banana cake
// built on one pound each of flour, butter, sugar, eggs and very ripe
// bananas, with every amount repeated in grams, plus two variations
// and three fail-proof tips. The entry is capped at 1000 characters,
// so every line earns its place.
const ENTRY = `ONE POUND BANANA CAKE
Flour 1 lb (454 g), butter 1 lb (454 g), sugar 1 lb (454 g), eggs 4-5 large (454 g), very ripe bananas 1 lb (454 g), mashed; plus 1 tsp baking powder, 1 tsp vanilla, pinch salt.
1. Heat oven 175C (350F). Grease and line a 9x5-inch loaf tin.
2. Beat soft butter and sugar 4 min until pale and fluffy. Beat in eggs one at a time, then vanilla and bananas.
3. Fold in flour, baking powder, salt, just combined, max 20 strokes.
4. Pour in, level top. Bake 60-70 min until a skewer comes out clean and the top springs back.
5. Cool in tin 10 min, then rack. Slice warm: golden caramelised crust, moist tender crumb, deep banana aroma.
Variations: Chocolate chip - fold in 100 g dark chocolate chips. Nutty crunch - top with 50 g chopped walnuts before baking.
Tips: Moist crumb: black-spotted bananas, never overmix. Even rise: room-temp eggs and butter, oven fully hot. Banana flavour: mash bananas to liquid, add a pinch of cinnamon.
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const text = ENTRY;
if (text.length < 1 || text.length > 1000) {
  throw new Error(`entry length ${text.length} is outside 1..1000`);
}
if (!text.trim()) {
  throw new Error("entry must not be only whitespace");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`wrote entry.txt (${text.length} chars)`);
