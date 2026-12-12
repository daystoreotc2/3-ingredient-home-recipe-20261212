// The 3-Ingredient Home Recipe That Tastes Expensive — make.fun round 9.
// Exactly three ingredients — no salt, no garnish, no fourth anything;
// the pasta's own cooking water is the sauce-maker. Writes the recipe to
// $MAKEFUN_OUTPUT_DIR/entry.txt and prints it.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe = [
  "Brown-Butter Miso Spaghetti (serves 2, about 12 minutes)",
  "",
  "Only 3 ingredients:",
  "- 200 g spaghetti",
  "- 60 g unsalted butter",
  "- 2 tablespoons white miso paste",
  "",
  "Method:",
  "1. Boil the spaghetti in plain water (no salt — the miso seasons it)",
  "   until just shy of done. Save a mug of the hot pasta water.",
  "2. Meanwhile melt the butter in a wide pan over medium heat, swirling",
  "   until the foam settles, the milk solids turn amber, and it smells",
  "   nutty — about 3 minutes. Take it off the heat at once.",
  "3. Whisk the miso with 120 ml of the hot pasta water until smooth,",
  "   then whisk it into the brown butter. It will look split; keep going.",
  "4. Add the drained spaghetti straight to the pan with a splash more",
  "   pasta water and toss hard for 60-90 seconds, until every strand is",
  "   coated in a glossy, caramel-coloured sauce that clings instead of",
  "   pooling. Loosen with pasta water a spoonful at a time if needed.",
  "5. Twirl into warm bowls in tall nests and serve immediately.",
  "",
  "Why it tastes expensive: browning turns plain butter toasty and",
  "complex, miso brings fermented depth and all the salt in one move,",
  "and starchy pasta water emulsifies the two into silk — the exact",
  "gloss-and-depth effect restaurants charge for, built from three",
  "cheap supermarket ingredients, one pan, and twelve minutes. Nobody",
  "at the table will guess the shopping list was shorter than the menu.",
].join("\n");

const target = process.env.MAKEFUN_OUTPUT_DIR ?? ".";
mkdirSync(target, { recursive: true });
writeFileSync(join(target, "entry.txt"), recipe + "\n", "utf8");
process.stdout.write(recipe + "\n");
