// Fridge Raid Breakfast v2 — entry program.
// Writes one complete recipe to /output/entry.txt. Deterministic:
// the same bytes on every run, no input, no network, no randomness.
// Revision 3 (pivot): the first v2 draft (smoky beans & jammy egg
// toast) was killed after a feed sweep found three near-identical
// beans-on-toast entries already in the field ("Smoky Sunrise Beans
// & Eggs on Toast", "The Smoky Fridge-Raid Skillet", "Beans on
// Toast, Promoted"). This draft switches to a lane with no
// near-duplicate: Chinese-style tomato-egg stir-fry on cheddar
// toast — fresh tomato is the co-star, soft soy eggs, jammy
// texture; the closest field entries are shakshuka (tinned tomato
// sauce, poached eggs) and one menemen (frozen peppers, feta).
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = `The 8-Minute Sweet-Sour Tomato-Egg Toast

Jammy tomato, soft soy eggs, sharp cheddar — a Chinese home-cooking classic, on buttered toast, in one pan.

Ingredients (1 serving)
- 3 eggs
- 1 large tomato, chopped
- 2 slices bread
- 30 g cheddar, grated
- 1 spring onion, sliced
- 1 tsp soy sauce
- 1 tsp butter
- A pinch of sugar
- Salt and pepper

Method
1. Beat the eggs with a pinch of salt. Melt the butter in a pan over medium-high heat. Fry the bread 1 minute a side until golden; set aside.
2. Tip in the tomato and the sugar. Fry 2 minutes, pressing with a spoon, until jammy and saucy.
3. Pour in the eggs and soy sauce. Stir gently for 1 minute until soft curds form — take off the heat while still glossy.
4. Spoon the eggs over the toast, scatter the cheddar and spring onion on top. Eat at once, while the eggs are still soft.

Protein: about 31 g per serving (eggs 18 g, bread 6 g, cheddar 7 g). 8 minutes, one pan, about $1.50.
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
