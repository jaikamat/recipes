/**
 * Nutrition reference table for the macro audit (scripts/audit-macros.ts).
 *
 * Keyed by the parser's normalized ingredient name (lowercase), AFTER
 * plural folding (trailing "s" stripped — "eggs" → "egg"). Values are
 * USDA FoodData Central or typical US product labels.
 *
 * Each entry gives macros per 100g, plus optional conversion helpers:
 * - density: grams per ml, for ingredients measured by volume
 * - piece:   grams per counted item ("1 onion", "2 scoops")
 * - lowConfidence: true when the value is a best guess (brand/label
 *   unknown) — the audit report calls these out so they can be corrected
 *   from a real label.
 *
 * Per-100g macro fields: cal, p (protein g), f (fat g), c (carbs g).
 */

export interface NutritionEntry {
  cal: number;
  p: number;
  f: number;
  c: number;
  /** grams per ml (volume ingredients). Water-like defaults to 1.0. */
  density?: number;
  /** grams per counted piece ("1 onion" → 150g). */
  piece?: number;
  /** Value is a guess; verify against the real product label. */
  lowConfidence?: boolean;
}

export const ZERO: NutritionEntry = { cal: 0, p: 0, f: 0, c: 0, density: 1 };

export const NUTRITION: Record<string, NutritionEntry> = {
  // ---- Proteins -----------------------------------------------------------
  'ground turkey': { cal: 150, p: 19, f: 8, c: 0 }, // 93/7 raw
  'lean ground turkey': { cal: 107, p: 25, f: 1.3, c: 0 }, // 99/1 (bao buns)
  'ground turkey (taco seasoned) or ground turkey + low-sodium taco seasoning packet': {
    cal: 160,
    p: 19,
    f: 8,
    c: 2,
    lowConfidence: true, // turkey + seasoning
  },
  '90% lean ground pork': { cal: 176, p: 20, f: 10, c: 0, lowConfidence: true },
  'chicken breast': { cal: 120, p: 22.5, f: 2.6, c: 0 },
  'boneless skinless chicken breast': { cal: 120, p: 22.5, f: 2.6, c: 0 },
  // Retail boneless/skinless thigh, raw and trimmed — fattier than breast
  'boneless skinless chicken thigh': { cal: 143, p: 19.7, f: 6.6, c: 0 },
  'chicken thigh': { cal: 143, p: 19.7, f: 6.6, c: 0 },
  // Perdue 98% fat free label: per 4 oz (112g) — 110 cal, 24g P, 1.5g F, 0 C
  'ground chicken breast': { cal: 98, p: 22, f: 1.5, c: 0, lowConfidence: true },
  'amylu paleo chicken andouille': {
    cal: 165,
    p: 15,
    f: 10.5,
    c: 1,
    lowConfidence: true,
  },
  'turkey italian sausage': { cal: 140, p: 17, f: 8, c: 1, lowConfidence: true },
  'italian sausage': { cal: 290, p: 16, f: 25, c: 2, lowConfidence: true }, // pork assumed
  'batch breakfast sausage': { cal: 0, p: 0, f: 0, c: 0 }, // resolved from the recipe by the script
  'batch dairy-free cheese sauce': { cal: 0, p: 0, f: 0, c: 0 }, // resolved from the recipe by the script
  'batch egg white tofu': { cal: 0, p: 0, f: 0, c: 0 }, // resolved from the recipe by the script
  ham: { cal: 145, p: 21, f: 6, c: 1.5 },
  bacon: { cal: 540, p: 37, f: 42, c: 1.4, piece: 12 }, // cooked, per strip
  egg: { cal: 143, p: 12.6, f: 9.5, c: 0.7, piece: 50 },
  'egg white': { cal: 52, p: 11, f: 0.2, c: 0.7, piece: 33 },
  'extra firm tofu': { cal: 90, p: 10, f: 5, c: 2 },
  // Retail 14 oz block (House Foods Premium Firm): 79g = 70 cal, 8P, 3.5F, 2C.
  // Must stay at or below extra-firm, which has less water per 100g.
  'firm tofu': { cal: 89, p: 10.1, f: 4.4, c: 2.5 },
  'soft tofu': { cal: 60, p: 6.5, f: 3.5, c: 1.8 },

  // ---- Dairy --------------------------------------------------------------
  'fairlife 2% ultra-filtered milk': { cal: 50, p: 5.4, f: 1.9, c: 2.5, density: 1.03 },
  // Fairlife Fat Free label: per 240ml 80cal, 13P, 0F, 6C
  'fairlife 0% ultra-filtered milk': { cal: 32, p: 5.3, f: 0, c: 2.4, density: 1.03 },
  'fairlife 2% ultra-filtered milk (or water)': {
    cal: 50,
    p: 5.4,
    f: 1.9,
    c: 2.5,
    density: 1.03,
  },
  // non-dairy — label: per 1 cup (224g) 70cal, 8P, 4.5F, 0C
  'ripple unsweetened original pea milk': { cal: 31, p: 3.6, f: 2, c: 0, density: 0.93 },
  cheddar: { cal: 403, p: 23, f: 33, c: 3, density: 0.47 }, // shredded, ~113g/cup
  parmesan: { cal: 431, p: 38, f: 29, c: 4 },
  'parmesan (parmigiano reggiano)': { cal: 431, p: 38, f: 29, c: 4 },
  gruyère: { cal: 413, p: 29.8, f: 32.3, c: 0.4 },
  '0% cottage cheese': { cal: 70, p: 12, f: 0, c: 5 },
  // creamed, large or small curd — USDA reference values
  '4% cottage cheese': { cal: 98, p: 11.1, f: 4.3, c: 3.4 },
  'cocojune unsweetened coconut yogurt': {
    cal: 107,
    p: 6.3,
    f: 8.2,
    c: 2.5,
    density: 1.03,
  }, // 170 cal per 159g tub serving
  'ricotta cheese': { cal: 174, p: 11, f: 13, c: 3 },
  'light cream cheese': { cal: 233, p: 8, f: 18, c: 8, lowConfidence: true },
  'fresh mozzarella': { cal: 280, p: 18, f: 22, c: 2 },
  'nonfat greek yogurt': { cal: 59, p: 10.2, f: 0.4, c: 3.6, density: 1.03 }, // plain, USDA
  'sour cream': { cal: 198, p: 2.4, f: 19, c: 4.6 },
  butter: { cal: 717, p: 0.9, f: 81, c: 0.1, density: 0.95, piece: 113 }, // piece = 1 stick
  ghee: { cal: 900, p: 0, f: 100, c: 0, density: 0.91 },

  // ---- Oils & fats --------------------------------------------------------
  'olive oil': { cal: 884, p: 0, f: 100, c: 0, density: 0.91 },
  'avocado oil': { cal: 884, p: 0, f: 100, c: 0, density: 0.91 },
  shortening: { cal: 884, p: 0, f: 100, c: 0, density: 0.81 },
  'canola oil': { cal: 884, p: 0, f: 100, c: 0, density: 0.92 },
  'sesame oil': { cal: 884, p: 0, f: 100, c: 0, density: 0.92 },
  'crunchy peanut butter': { cal: 588, p: 25, f: 50, c: 20 },
  'peanut butter': { cal: 588, p: 25, f: 50, c: 20 },
  'raw almond butter': { cal: 614, p: 21, f: 56, c: 19 },
  'pbfit peanut butter powder': { cal: 437, p: 50, f: 12.5, c: 31 },
  'peanut butter powder': { cal: 437, p: 50, f: 12.5, c: 31, density: 0.54 }, // PBfit: 16g per 2 TBSP

  // ---- Grains, flours, starches ------------------------------------------
  '00 flour': { cal: 364, p: 11, f: 1, c: 76, density: 0.53 },
  'oat flour': { cal: 404, p: 15, f: 9, c: 66, density: 0.4 },
  'almond flour': { cal: 571, p: 21, f: 50, c: 21, density: 0.41 },
  'ground almond': { cal: 571, p: 21, f: 50, c: 21 },
  'rolled oat': { cal: 379, p: 13, f: 6.5, c: 67, density: 0.34 },
  cornstarch: { cal: 381, p: 0.3, f: 0.1, c: 91, density: 0.54 },
  breadcrumb: { cal: 395, p: 13, f: 5.3, c: 72 },
  "annie's organic flaky biscuit": {
    cal: 298,
    p: 5.3,
    f: 10.5,
    c: 43.9,
    piece: 57,
    lowConfidence: true, // label: 170 cal / 3P / 6F / 25C per 57g biscuit
  },
  // Bob's Red Mill label: per 47g dry — 170 cal, 6P, 1F, 34C (5g fiber).
  // 1/4 cup dry = 47g, so a cup is ~188g (density 0.79).
  'semi-pearled farro': { cal: 362, p: 12.8, f: 2.1, c: 72.3, density: 0.79 },
  farro: { cal: 362, p: 12.8, f: 2.1, c: 72.3, density: 0.79 },
  'basmati rice': { cal: 365, p: 7.5, f: 0.6, c: 80, density: 0.85 }, // dry
  'uncooked basmati rice': { cal: 365, p: 7.5, f: 0.6, c: 80, density: 0.85 },
  'short-grain white rice': { cal: 358, p: 6.5, f: 0.5, c: 79, density: 0.85 }, // dry
  polenta: { cal: 362, p: 8, f: 2, c: 79, density: 0.65 }, // dry cornmeal
  // Dry stone-ground grits, whole-grain white corn. 1 cup ≈ 170g.
  'stone-ground grits': { cal: 365, p: 8.5, f: 2.5, c: 76, density: 0.68, lowConfidence: true },
  grit: { cal: 365, p: 8.5, f: 2.5, c: 76, density: 0.68, lowConfidence: true }, // plural fold of "grits"
  'martha white self-rising cornmeal': {
    cal: 370,
    p: 8,
    f: 3.5,
    c: 77,
    lowConfidence: true,
  },
  'vital wheat gluten': { cal: 370, p: 75, f: 2, c: 14 },
  'active dry yeast': { cal: 325, p: 40, f: 8, c: 41, density: 0.65 },
  // Carbe Diem label: per 56g dry — 110 cal, 8P, 0.5F, 40C (24g fiber).
  // Carbs here are TOTAL carbs, matching the house macro convention.
  'carbe diem spaghetti': { cal: 196, p: 14.3, f: 0.9, c: 71.4 },
  'carbe diem elbow pasta': { cal: 196, p: 14.3, f: 0.9, c: 71.4 },
  'carbe diem rotini': { cal: 196, p: 14.3, f: 0.9, c: 71.4 },
  // Generic high-protein wheat pasta (Barilla Protein+ style label):
  // per 56g dry — 200 cal, 10P, 1.5F, 38C.
  'protein pasta': { cal: 357, p: 17.9, f: 2.7, c: 67.9, lowConfidence: true },
  'leftover bread stuffing': {
    cal: 195,
    p: 4,
    f: 8,
    c: 26,
    density: 0.42,
    lowConfidence: true,
  },
  // USDA "stuffing, cornbread, dry mix, prepared". Homemade cornbread
  // dressing varies with the butter and add-ins (sausage runs higher).
  'leftover cornbread stuffing': {
    cal: 179,
    p: 2.9,
    f: 8.8,
    c: 21.9,
    lowConfidence: true,
  },

  // ---- Sweeteners ---------------------------------------------------------
  'granulated sugar': { cal: 387, p: 0, f: 0, c: 100, density: 0.85 },
  'brown sugar': { cal: 380, p: 0, f: 0, c: 98, density: 0.81 },
  'coconut sugar': { cal: 375, p: 0, f: 0, c: 94, density: 0.75 },
  erythritol: { cal: 0, p: 0, f: 0, c: 0, density: 0.8 },
  // FDA counts allulose at 0.4 kcal/g; carbs zeroed to match erythritol's net-carb treatment
  allulose: { cal: 40, p: 0, f: 0, c: 0, density: 0.8 },
  honey: { cal: 304, p: 0.3, f: 0, c: 82, density: 1.42 },
  'maple syrup': { cal: 260, p: 0, f: 0, c: 67, density: 1.32 },
  molasses: { cal: 290, p: 0, f: 0, c: 75, density: 1.4 },

  // ---- Chocolate & baking -------------------------------------------------
  'chocolate chip': { cal: 500, p: 3.5, f: 28.6, c: 64.3, density: 0.72 }, // Toll House semisweet label
  'chocolate chips (toll house)': { cal: 500, p: 3.5, f: 28.6, c: 64.3 },
  'dark chocolate': { cal: 598, p: 7.8, f: 42.6, c: 45.9 }, // USDA 70-85% cacao, dairy-free
  'dutch process cocoa powder': { cal: 228, p: 19.6, f: 13.7, c: 57.9, density: 0.41 },
  'vanilla extract': { cal: 288, p: 0, f: 0, c: 13, density: 0.88 },
  'baking powder': { cal: 53, p: 0, f: 0, c: 28, density: 0.9 },
  'baking soda': ZERO,
  "box devil's food cake mix": {
    cal: 1600,
    p: 16,
    f: 24,
    c: 320,
    piece: 432,
    lowConfidence: true,
  }, // per box, via piece grams
  'box instant chocolate pudding mix': {
    cal: 400,
    p: 0,
    f: 0,
    c: 100,
    piece: 110,
    lowConfidence: true,
  },
  'chocolate icing': { cal: 397, p: 1, f: 17, c: 63, lowConfidence: true }, // canned frosting per 100g
  'espresso powder or 1/2 tsp ground coffee': ZERO,
  'decaf espresso powder': ZERO,
  'decaf instant coffee': ZERO,

  // ---- Broths, sauces, condiments ----------------------------------------
  'kirkland chicken bone broth': { cal: 18.75, p: 4.6, f: 0, c: 0, density: 1 },
  'chicken bouillon paste': {
    cal: 250,
    p: 8,
    f: 8,
    c: 33,
    density: 1.1,
    lowConfidence: true,
  },
  'soy sauce': { cal: 53, p: 8, f: 0, c: 5, density: 1.15 },
  'light soy sauce': { cal: 53, p: 8, f: 0, c: 5, density: 1.15 },
  'dark soy sauce': { cal: 60, p: 8, f: 0, c: 8, density: 1.2 },
  'coconut aminos': { cal: 85, p: 1, f: 0, c: 17, density: 1.15, lowConfidence: true }, // ~5 cal per tsp label
  'oyster sauce': { cal: 51, p: 1.4, f: 0, c: 11, density: 1.25 },
  'worcestershire sauce': { cal: 78, p: 0, f: 0, c: 19, density: 1.1 },
  'hot sauce': { cal: 11, p: 0.5, f: 0.4, c: 1.8, density: 1 },
  'white vinegar': { cal: 18, p: 0, f: 0, c: 0, density: 1 },
  'rice vinegar': { cal: 18, p: 0, f: 0, c: 0.5, density: 1 },
  'cooking sake': { cal: 100, p: 0.3, f: 0, c: 4, density: 1, lowConfidence: true }, // Morita ryorishu, salted; check label
  'apple cider vinegar': { cal: 21, p: 0, f: 0, c: 0.9, density: 1 },
  'chili crisp': { cal: 520, p: 7, f: 50, c: 13, density: 0.9, lowConfidence: true }, // oil-based; brand varies
  'light coconut milk': { cal: 64, p: 0, f: 5.8, c: 2.6, density: 0.99 }, // canned, light (~50 cal per 1/3 cup)
  'coconut milk': { cal: 197, p: 2, f: 21, c: 2.8, density: 0.98 }, // canned, full-fat
  'chinese black vinegar': {
    cal: 50,
    p: 0.5,
    f: 0,
    c: 12,
    density: 1.1,
    lowConfidence: true,
  },
  'shaoxing wine': { cal: 100, p: 0.5, f: 0, c: 5, density: 1, lowConfidence: true },
  // Thick jarred paste (Lee Kum Kee black bean garlic style): ~30 cal per
  // 1 TBSP (18g). The oily chili-crisp style runs far higher in fat.
  'spicy black bean sauce': {
    cal: 165,
    p: 5.5,
    f: 6,
    c: 22,
    density: 1.2,
    lowConfidence: true,
  },
  'dry white wine': { cal: 82, p: 0.1, f: 0, c: 2.6, density: 0.99 }, // pinot grigio/sauv blanc
  // Supermarket shelf-stable cooking wine (Holland House style label): per
  // 30ml — 20 cal, 1C, 190mg sodium. Salted, unlike drinking wine.
  'white cooking wine': { cal: 67, p: 0, f: 0, c: 3.3, density: 0.99 },
  doubanjiang: { cal: 130, p: 6, f: 5, c: 15, lowConfidence: true },
  'calabrian chile': { cal: 230, p: 2, f: 23, c: 6, density: 0.95, lowConfidence: true }, // jarred, chopped in oil
  'marinara sauce': { cal: 72, p: 1.6, f: 4.8, c: 5.6 }, // Rao's-style
  'jar marinara sauce': { cal: 72, p: 1.6, f: 4.8, c: 5.6, piece: 680 }, // 24oz jar
  'marinara sauce for dipping': { cal: 72, p: 1.6, f: 4.8, c: 5.6 },
  'can red enchilada sauce': { cal: 42, p: 1, f: 2, c: 6, lowConfidence: true },
  'basil pesto sauce': { cal: 460, p: 5, f: 46, c: 6, lowConfidence: true },
  'sofrito sauce': { cal: 90, p: 1.5, f: 6, c: 8, lowConfidence: true },
  'dijon mustard': { cal: 66, p: 4, f: 4, c: 6, density: 1.05 },
  "tony chachere's instant roux mix": {
    cal: 360,
    p: 9,
    f: 1,
    c: 76,
    density: 0.55,
    lowConfidence: true,
  },
  'powdered roux mix': {
    cal: 360,
    p: 9,
    f: 1,
    c: 76,
    density: 0.55,
    lowConfidence: true,
  },
  'lemon juice': { cal: 22, p: 0.4, f: 0.2, c: 6.9, density: 1 },
  'lime juice': { cal: 25, p: 0.4, f: 0.1, c: 8.4, density: 1.02 },
  'white miso': { cal: 199, p: 12, f: 6, c: 26, density: 1.15, lowConfidence: true },
  // Seasoned/roasted seaweed snack pack: 4g pack ≈ 25 cal, 1P, 2F, 0C.
  'chung jung one perilla oil seaweed': {
    cal: 625,
    p: 25,
    f: 50,
    c: 0,
    piece: 4,
    lowConfidence: true,
  },

  // ---- Tomatoes -----------------------------------------------------------
  tomato: { cal: 18, p: 0.9, f: 0.2, c: 3.9 },
  'cherry tomato': { cal: 18, p: 0.9, f: 0.2, c: 3.9, piece: 17 },
  'tomato paste': { cal: 82, p: 4.3, f: 0.5, c: 19, density: 1.1 },
  'crushed tomato': { cal: 32, p: 1.6, f: 0.3, c: 7 },
  'canned tomato': { cal: 19, p: 0.9, f: 0.1, c: 4.3 },
  '6-in-1 ground tomato': { cal: 27, p: 1.5, f: 0, c: 5 },

  // ---- Beans & legumes ----------------------------------------------------
  'can no-salt-added black bean': {
    cal: 57,
    p: 3.5,
    f: 0.2,
    c: 9.6,
    lowConfidence: true,
  }, // per 100g as-canned
  'kidney bean': { cal: 112, p: 7, f: 0.4, c: 19, piece: 255 }, // drained; piece = drained 15oz can
  chickpea: { cal: 139, p: 7.5, f: 2.4, c: 21, piece: 250 }, // drained; piece = drained can
  'chili bean': { cal: 92, p: 4.6, f: 0.8, c: 16, piece: 454, lowConfidence: true },
  // Canned, drained and rinsed; piece = drained 15oz can, as for kidney bean.
  'black bean': { cal: 91, p: 6, f: 0.3, c: 16.6, piece: 255 },
  'pinto bean': { cal: 97, p: 5.9, f: 0.8, c: 17.8, piece: 255 },
  "bush's chili magic white chili starter": {
    cal: 46,
    p: 2.4,
    f: 0.4,
    c: 8.5,
    piece: 425,
    lowConfidence: true,
  },
  // Read off the can: 1/2 cup (130g) = 100 cal, 5P, 0.5F, 18C, 1000mg sodium,
  // ~3.5 servings per container. Pinto beans in tomato paste.
  "bush's chili magic classic southwest chili starter": {
    cal: 76.9,
    p: 3.8,
    f: 0.4,
    c: 13.8,
    piece: 439,
  },
  'dried pinto bean': { cal: 347, p: 21, f: 1, c: 63 },

  // ---- Produce ------------------------------------------------------------
  onion: { cal: 40, p: 1.1, f: 0.1, c: 9.3, piece: 150 },
  'green onion': { cal: 32, p: 1.8, f: 0.2, c: 7.3, piece: 15 },
  scallion: { cal: 32, p: 1.8, f: 0.2, c: 7.3 },
  'garlic paste': { cal: 149, p: 6.4, f: 0.5, c: 33, density: 1.1 },
  'garlic clove': { cal: 149, p: 6.4, f: 0.5, c: 33, piece: 3 }, // per clove, minced
  'ginger paste': { cal: 80, p: 1.8, f: 0.8, c: 18, density: 1.1 },
  carrot: { cal: 41, p: 0.9, f: 0.2, c: 9.6 },
  asparagus: { cal: 20, p: 2.2, f: 0.1, c: 3.9 }, // raw, trimmed
  'frozen pea': { cal: 77, p: 5.2, f: 0.4, c: 13.6, density: 0.61 }, // cup ~145g
  celery: { cal: 14, p: 0.7, f: 0.2, c: 3 },
  'baby carrot': { cal: 41, p: 0.9, f: 0.2, c: 9.6 },
  spinach: { cal: 23, p: 2.9, f: 0.4, c: 3.6, piece: 283, density: 0.13 }, // piece = 10oz bag; cup ~30g
  kale: { cal: 49, p: 4.3, f: 0.9, c: 8.8, piece: 15, density: 0.07 }, // piece = 1 large leaf, destemmed
  'chopped broccoli floret': { cal: 34, p: 2.8, f: 0.4, c: 7, density: 0.37 }, // cup ~88g
  zucchini: { cal: 17, p: 1.2, f: 0.3, c: 3.1, piece: 200 },
  'medium zucchini': { cal: 17, p: 1.2, f: 0.3, c: 3.1, piece: 200 },
  'medium sweet potato': { cal: 86, p: 1.6, f: 0.1, c: 20, piece: 130 },
  'yukon gold potato': { cal: 79, p: 2.1, f: 0.1, c: 17.8, piece: 170 }, // raw, skin on
  'bell pepper': { cal: 26, p: 1, f: 0.3, c: 5.5, piece: 150 }, // mixed red/green, trimmed
  'poblano pepper': { cal: 20, p: 1, f: 0.2, c: 4.6, piece: 100, lowConfidence: true },
  'serrano pepper': { cal: 32, p: 1.7, f: 0.4, c: 6.7, piece: 6 },
  'small serrano chile': { cal: 32, p: 1.7, f: 0.4, c: 6.7, piece: 6 },
  jalapeño: { cal: 29, p: 0.9, f: 0.4, c: 6.5, piece: 14 },
  'crimini mushroom': { cal: 22, p: 2.5, f: 0.1, c: 4.3, piece: 227 }, // piece = 8oz box
  'dried shiitake mushroom': { cal: 296, p: 9.6, f: 1, c: 75 },
  'mushroom powder': { cal: 296, p: 10, f: 1, c: 75, density: 0.33, lowConfidence: true }, // ground dried mushrooms
  'dried red chile': { cal: 324, p: 12, f: 6, c: 70, piece: 2 },
  lemon: { cal: 29, p: 1.1, f: 0.3, c: 9.3, piece: 58 },
  'lemon zest': { cal: 47, p: 1.5, f: 0.3, c: 16, density: 0.4 }, // USDA lemon peel, raw
  banana: { cal: 89, p: 1.1, f: 0.3, c: 23, piece: 118 },
  'ripe banana': { cal: 89, p: 1.1, f: 0.3, c: 23, piece: 118 },
  apple: { cal: 52, p: 0.3, f: 0.2, c: 13.8, piece: 182 }, // raw, with skin
  // canned, unsweetened (not pie filling); piece = 15 oz can
  'pumpkin puree': { cal: 34, p: 1.1, f: 0.3, c: 8.1, density: 1.02, piece: 425 },
  'fresh blackberry': { cal: 43, p: 1.4, f: 0.5, c: 10, density: 0.6 },
  'frozen wild blueberry': { cal: 57, p: 0.7, f: 0.3, c: 14, density: 0.65 },
  'blueberry preserve': { cal: 250, p: 0, f: 0, c: 62, density: 1.35 },
  'apricot jam': { cal: 250, p: 0, f: 0, c: 62, density: 1.35 },
  'medjool date': { cal: 277, p: 1.8, f: 0.2, c: 75, piece: 22 }, // pitted, per date
  'frozen date paste cube': { cal: 277, p: 1.8, f: 0.2, c: 75, piece: 30 }, // ~2 TBSP cube
  applesauce: { cal: 42, p: 0.1, f: 0.1, c: 11, piece: 90 }, // piece = 90g pouch
  'unsweetened applesauce': { cal: 42, p: 0.1, f: 0.1, c: 11, piece: 90 },
  cilantro: { cal: 23, p: 2.1, f: 0.5, c: 3.7, density: 0.1 },
  dill: { cal: 43, p: 3.5, f: 1.1, c: 7, density: 0.1 }, // fresh dill weed
  basil: { cal: 23, p: 3.2, f: 0.6, c: 2.7 },
  'basil leave': { cal: 23, p: 3.2, f: 0.6, c: 2.7, piece: 0.5, density: 0.1 },
  'fresh thyme': { cal: 101, p: 5.6, f: 1.7, c: 24, piece: 1 }, // piece = 1 sprig

  // ---- Nuts & seeds -------------------------------------------------------
  cashew: { cal: 553, p: 18, f: 44, c: 30 },
  'chopped pecan': { cal: 691, p: 9, f: 72, c: 14, density: 0.45 },
  'roasted peanut': { cal: 587, p: 24, f: 50, c: 21 },
  'sliced almond': { cal: 579, p: 21, f: 50, c: 22, density: 0.38 },
  'chia seed': { cal: 486, p: 17, f: 31, c: 42, density: 0.7 },
  'flax seed': { cal: 534, p: 18, f: 42, c: 29, density: 0.6 },
  'sesame seed': { cal: 573, p: 17, f: 50, c: 23, density: 0.6 },

  // ---- Protein powders ----------------------------------------------------
  'vanilla whey protein': {
    cal: 400,
    p: 80,
    f: 5,
    c: 10,
    piece: 30,
    lowConfidence: true,
  }, // piece = scoop
  'unflavored whey protein': { cal: 380, p: 85, f: 3, c: 4, lowConfidence: true },
  // pea protein — label: per ~28g scoop 100cal, 20P, 2F, 0.5C
  'truvani unflavored protein powder': { cal: 357, p: 71, f: 7, c: 2, piece: 28 },
  // Orgain Organic Protein & Superfoods (Vanilla Bean) — label: per 51g (2 scoops) 160cal, 21P, 4.5F, 20C (8g fiber)
  'orgain vanilla protein powder': { cal: 314, p: 41, f: 8.8, c: 39, piece: 25.5 },

  // ---- Spices & seasonings (meaningful quantities only) -------------------
  'sea salt': ZERO,
  msg: ZERO,
  'sodium citrate': ZERO,
  'xanthan gum': ZERO, // sub-gram thickener; negligible macros
  'nutritional yeast': {
    cal: 345,
    p: 50,
    f: 6,
    c: 36,
    density: 0.33,
    lowConfidence: true,
  },
  'black pepper': { cal: 251, p: 10, f: 3.3, c: 64, density: 0.48 },
  'white pepper': { cal: 296, p: 10, f: 2.1, c: 69, density: 0.48 },
  'szechuan peppercorn': { cal: 280, p: 9, f: 8, c: 60, lowConfidence: true },
  'cayenne pepper': { cal: 318, p: 12, f: 17, c: 57, density: 0.42 },
  'red pepper flake': { cal: 318, p: 12, f: 17, c: 57, density: 0.36, piece: 0.5 },
  'chili flake': { cal: 318, p: 12, f: 17, c: 57, density: 0.36 },
  'gochugaru chile powder': { cal: 280, p: 12, f: 10, c: 50, lowConfidence: true },
  'chili powder': { cal: 282, p: 13.5, f: 14, c: 50, density: 0.42 },
  'kashmiri chili powder': { cal: 282, p: 13.5, f: 14, c: 50, density: 0.42 },
  'smokey chipotle powder or bbq spice': {
    cal: 280,
    p: 12,
    f: 10,
    c: 55,
    density: 0.45,
    lowConfidence: true,
  },
  paprika: { cal: 282, p: 14, f: 13, c: 54, density: 0.46 },
  'smoked paprika': { cal: 282, p: 14, f: 13, c: 54, density: 0.46 },
  cumin: { cal: 375, p: 18, f: 22, c: 44, density: 0.5 },
  'cumin seed': { cal: 375, p: 18, f: 22, c: 44, density: 0.5 },
  'ground cumin': { cal: 375, p: 18, f: 22, c: 44, density: 0.5 },
  'ground turmeric': { cal: 312, p: 9.7, f: 3.3, c: 67, density: 0.45 },
  // Aleppo pepper — semi-dried, oily flakes; approximated from red pepper flakes
  'aleppo pepper': { cal: 300, p: 12, f: 15, c: 55, density: 0.4, lowConfidence: true },
  // za'atar — thyme/oregano, sumac, sesame, often salt; blends vary
  "za'atar": { cal: 300, p: 10, f: 15, c: 45, density: 0.4, lowConfidence: true },
  'fennel seed': { cal: 345, p: 15.8, f: 14.9, c: 52.3, density: 0.42 },
  'ground coriander': { cal: 298, p: 12, f: 18, c: 55, density: 0.4 },
  'coriander powder': { cal: 298, p: 12, f: 18, c: 55, density: 0.4 },
  'garam masala': { cal: 320, p: 12, f: 12, c: 50, density: 0.45 },
  'tunisian spice blend': {
    cal: 320,
    p: 12,
    f: 12,
    c: 50,
    density: 0.45,
    lowConfidence: true,
  },
  'cajun seasoning': { cal: 260, p: 8, f: 5, c: 50, density: 0.55, lowConfidence: true },
  'italian seasoning': { cal: 265, p: 9, f: 7, c: 55, density: 0.25 },
  'chili seasoning': {
    cal: 282,
    p: 13.5,
    f: 14,
    c: 50,
    density: 0.42,
    lowConfidence: true,
  },
  'taco seasoning': { cal: 270, p: 5, f: 3, c: 55, piece: 37, lowConfidence: true },
  sazon: { cal: 0, p: 0, f: 0, c: 0, piece: 1.4 },
  'deep brand ready-to-cook biryani spice packet': {
    cal: 350,
    p: 10,
    f: 12,
    c: 50,
    piece: 15,
    lowConfidence: true,
  },
  'garlic powder': { cal: 331, p: 16.5, f: 0.7, c: 73, density: 0.55 },
  'onion powder': { cal: 341, p: 10, f: 1, c: 79, density: 0.48 },
  cinnamon: { cal: 247, p: 4, f: 1.2, c: 81, density: 0.53 },
  'cinnamon stick': { cal: 247, p: 4, f: 1.2, c: 81, piece: 4 },
  'ground cardamom': { cal: 311, p: 11, f: 7, c: 68, density: 0.4 },
  'cardamom seed': { cal: 311, p: 11, f: 7, c: 68 },
  nutmeg: { cal: 525, p: 6, f: 36, c: 49, density: 0.5 },
  sage: { cal: 315, p: 11, f: 13, c: 61, density: 0.3 },
  rosemary: { cal: 331, p: 5, f: 15, c: 64, density: 0.3 },
  'dried rosemary': { cal: 331, p: 5, f: 15, c: 64, density: 0.3 },
  // celery seed cut with salt, roughly 1:2 — 1 tsp ≈ 2.5g
  'celery salt': { cal: 130, p: 4, f: 8, c: 11, density: 0.5, lowConfidence: true },
  'dried dill': { cal: 253, p: 20, f: 4.4, c: 55.8, density: 0.2 }, // 1 tsp ≈ 1g
  'dried marjoram': { cal: 271, p: 12.7, f: 7, c: 60.6, density: 0.2 },
  'dried oregano': { cal: 265, p: 9, f: 4, c: 69, density: 0.3 },
  'dried parsley': { cal: 292, p: 26.6, f: 5.5, c: 50, density: 0.09 }, // 1 TBSP ≈ 1.3g
  'dried cilantro': { cal: 279, p: 21.9, f: 4.8, c: 52, density: 0.12 }, // dried coriander leaf
  'dried thyme': { cal: 276, p: 9.1, f: 7.4, c: 64, density: 0.3 },
  'crushed oregano leave': { cal: 265, p: 9, f: 4, c: 69, density: 0.3 },
  'dried basil': { cal: 233, p: 23, f: 4, c: 48, density: 0.25 },
  'dry mustard': { cal: 508, p: 26, f: 36, c: 28, density: 0.5 },
  'chinese five-spice powder': { cal: 347, p: 13, f: 9, c: 67, density: 0.5 },
  'kasoori methi': { cal: 323, p: 23, f: 6, c: 58, density: 0.2 },
  'whole clove': { cal: 274, p: 6, f: 13, c: 66, density: 0.45 },
  'saffron strand': { cal: 310, p: 11, f: 6, c: 65 },
  'small bay leaf': { cal: 313, p: 8, f: 8, c: 75, piece: 0.2 },
  'bay leaf': { cal: 313, p: 8, f: 8, c: 75, piece: 0.2 },
  'bay leave': { cal: 313, p: 8, f: 8, c: 75, piece: 0.2 }, // plural fold of "bay leaves"
  'assam tea': ZERO,

  // ---- Liquids ------------------------------------------------------------
  water: ZERO,
  'cold water': ZERO,
  'warm water': ZERO,
  'hot water': ZERO,
  'reserved pasta water': ZERO,
};

/**
 * Names intentionally treated as zero-calorie/garnish in the audit when
 * they appear as unparsed pass-through lines ("Salt to taste").
 */
export const PASSTHROUGH_OK =
  /to taste|for serving|for garnish|^pinch|^sea salt|^black pepper|^olive oil for|^cilantro|^fried onion|^fresh mint|^homemade crouton/i;
