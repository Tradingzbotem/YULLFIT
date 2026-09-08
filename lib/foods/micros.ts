import { FOOD_MICRO_KEYS, type FoodMicros } from './types';

export type MicroGroup = 'mineral' | 'vitamin';

export const FOOD_MICRO_META: Record<
  keyof FoodMicros,
  { unit: 'mg' | 'µg'; digits: number; group: MicroGroup }
> = {
  sodium: { unit: 'mg', digits: 0, group: 'mineral' },
  potassium: { unit: 'mg', digits: 0, group: 'mineral' },
  calcium: { unit: 'mg', digits: 0, group: 'mineral' },
  magnesium: { unit: 'mg', digits: 1, group: 'mineral' },
  iron: { unit: 'mg', digits: 2, group: 'mineral' },
  zinc: { unit: 'mg', digits: 2, group: 'mineral' },
  vitaminA: { unit: 'µg', digits: 0, group: 'vitamin' },
  vitaminC: { unit: 'mg', digits: 1, group: 'vitamin' },
  vitaminD: { unit: 'µg', digits: 1, group: 'vitamin' },
  vitaminE: { unit: 'mg', digits: 2, group: 'vitamin' },
  vitaminB1: { unit: 'mg', digits: 2, group: 'vitamin' },
  vitaminB2: { unit: 'mg', digits: 2, group: 'vitamin' },
  vitaminB3: { unit: 'mg', digits: 2, group: 'vitamin' },
  vitaminB6: { unit: 'mg', digits: 2, group: 'vitamin' },
  vitaminB9: { unit: 'µg', digits: 0, group: 'vitamin' },
  vitaminB12: { unit: 'µg', digits: 2, group: 'vitamin' },
};

export const FOOD_MICRO_MINERALS = FOOD_MICRO_KEYS.filter((key) => FOOD_MICRO_META[key].group === 'mineral');
export const FOOD_MICRO_VITAMINS = FOOD_MICRO_KEYS.filter((key) => FOOD_MICRO_META[key].group === 'vitamin');

function fold(name: string): string {
  return name
    .toLowerCase()
    .replace(/ł/g, 'l')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9%]+/g, ' ')
    .trim();
}

function m(
  sodium: number,
  potassium: number,
  calcium: number,
  magnesium: number,
  iron: number,
  zinc: number,
  vitaminA: number,
  vitaminC: number,
  vitaminD: number,
  vitaminE: number,
  vitaminB1: number,
  vitaminB2: number,
  vitaminB3: number,
  vitaminB6: number,
  vitaminB9: number,
  vitaminB12: number,
): FoodMicros {
  return {
    sodium,
    potassium,
    calcium,
    magnesium,
    iron,
    zinc,
    vitaminA,
    vitaminC,
    vitaminD,
    vitaminE,
    vitaminB1,
    vitaminB2,
    vitaminB3,
    vitaminB6,
    vitaminB9,
    vitaminB12,
  };
}

/** Typical values per 100 g (USDA / tables of food composition). */
const P = {
  egg: m(142, 138, 56, 12, 1.75, 1.29, 160, 0, 2, 1.05, 0.04, 0.46, 0.08, 0.17, 47, 0.89),
  chicken: m(74, 256, 15, 29, 1.04, 1, 6, 0, 0.1, 0.27, 0.07, 0.11, 10.4, 0.6, 4, 0.34),
  turkey: m(65, 293, 12, 27, 1.1, 1.7, 0, 0, 0.1, 0.1, 0.04, 0.15, 8.1, 0.56, 8, 0.4),
  beef: m(72, 318, 12, 22, 2.6, 5.5, 0, 0, 0.1, 0.4, 0.05, 0.18, 5.4, 0.38, 6, 2.6),
  pork: m(62, 423, 19, 28, 0.9, 2.4, 2, 0, 0.7, 0.2, 0.7, 0.3, 5, 0.5, 5, 0.7),
  processedMeat: m(1100, 250, 10, 16, 1.1, 1.8, 0, 0, 0.6, 0.2, 0.4, 0.16, 4.2, 0.35, 4, 0.6),
  liver: m(79, 352, 6, 20, 6.2, 4, 6500, 18, 1.2, 0.5, 0.2, 2.8, 13, 0.9, 260, 60),
  salmon: m(59, 363, 12, 29, 0.8, 0.64, 40, 0, 11, 3.55, 0.23, 0.38, 8.5, 0.8, 25, 3.2),
  whiteFish: m(78, 413, 16, 32, 0.38, 0.45, 12, 1, 1.2, 0.8, 0.08, 0.07, 2.3, 0.2, 8, 1),
  tuna: m(247, 237, 14, 30, 1.6, 0.8, 17, 0, 1.7, 0.8, 0.03, 0.07, 10, 0.32, 4, 2.2),
  shrimp: m(111, 259, 70, 37, 0.5, 1.3, 54, 0, 0.1, 1.3, 0.03, 0.02, 1.8, 0.16, 3, 1.1),
  milk: m(47, 150, 120, 11, 0.03, 0.48, 55, 0.2, 1.2, 0.03, 0.04, 0.19, 0.09, 0.04, 5, 0.53),
  yogurt: m(46, 155, 121, 12, 0.05, 0.59, 27, 0.5, 0.1, 0.03, 0.03, 0.14, 0.08, 0.03, 7, 0.37),
  cottage: m(364, 104, 83, 8, 0.07, 0.47, 37, 0, 0.1, 0.08, 0.03, 0.16, 0.13, 0.05, 12, 0.63),
  cheeseHard: m(621, 76, 721, 28, 0.68, 3.9, 265, 0, 0.6, 0.28, 0.03, 0.43, 0.06, 0.07, 18, 0.83),
  cheeseSoft: m(627, 76, 388, 20, 0.3, 2.4, 174, 0, 0.4, 0.24, 0.03, 0.3, 0.1, 0.08, 27, 1.1),
  riceCooked: m(1, 35, 10, 12, 0.2, 0.49, 0, 0, 0, 0.04, 0.02, 0.01, 0.4, 0.09, 3, 0),
  riceDry: m(5, 115, 28, 25, 0.8, 1.1, 0, 0, 0, 0.11, 0.07, 0.05, 1.6, 0.16, 8, 0),
  oats: m(2, 429, 54, 177, 4.72, 3.97, 0, 0, 0, 0.42, 0.76, 0.14, 0.96, 0.12, 56, 0),
  oatmeal: m(4, 70, 9, 27, 0.9, 0.7, 0, 0, 0, 0.08, 0.08, 0.02, 0.14, 0.02, 6, 0),
  pastaDry: m(6, 223, 21, 53, 1.3, 1.4, 0, 0, 0, 0.11, 0.09, 0.06, 1.7, 0.14, 18, 0),
  pastaCooked: m(1, 44, 7, 18, 0.5, 0.5, 0, 0, 0, 0.06, 0.02, 0.02, 0.4, 0.05, 7, 0),
  bread: m(490, 165, 151, 23, 3.6, 0.7, 0, 0, 0, 0.2, 0.4, 0.25, 4.4, 0.08, 85, 0),
  breadWhole: m(400, 248, 107, 82, 2.5, 1.8, 0, 0, 0, 0.54, 0.39, 0.14, 4.4, 0.18, 50, 0),
  potato: m(5, 379, 12, 23, 0.67, 0.3, 1, 13, 0, 0.01, 0.08, 0.03, 1.44, 0.3, 10, 0),
  sweetPotato: m(55, 337, 30, 25, 0.61, 0.3, 709, 2.4, 0, 0.26, 0.08, 0.06, 0.56, 0.21, 11, 0),
  broccoli: m(33, 316, 47, 21, 0.73, 0.41, 31, 89, 0, 0.78, 0.07, 0.12, 0.64, 0.18, 63, 0),
  spinach: m(79, 558, 99, 79, 2.71, 0.53, 469, 28, 0, 2, 0.08, 0.19, 0.72, 0.2, 194, 0),
  kale: m(38, 491, 150, 47, 1.5, 0.6, 241, 93, 0, 1.5, 0.11, 0.13, 1, 0.27, 141, 0),
  carrot: m(69, 320, 33, 12, 0.3, 0.24, 835, 5.9, 0, 0.66, 0.07, 0.06, 0.98, 0.14, 19, 0),
  tomato: m(5, 237, 10, 11, 0.27, 0.17, 42, 14, 0, 0.54, 0.04, 0.02, 0.59, 0.08, 15, 0),
  cucumber: m(2, 147, 16, 13, 0.28, 0.2, 5, 2.8, 0, 0.03, 0.03, 0.03, 0.1, 0.04, 7, 0),
  pepper: m(4, 211, 7, 12, 0.43, 0.25, 157, 128, 0, 1.58, 0.05, 0.09, 0.98, 0.29, 46, 0),
  lettuce: m(28, 194, 36, 13, 0.86, 0.18, 436, 9.2, 0, 0.22, 0.07, 0.08, 0.38, 0.09, 38, 0),
  cabbage: m(18, 170, 40, 12, 0.47, 0.18, 5, 36.6, 0, 0.15, 0.06, 0.04, 0.23, 0.12, 43, 0),
  onion: m(4, 146, 23, 10, 0.21, 0.17, 0, 7.4, 0, 0.02, 0.05, 0.03, 0.12, 0.12, 19, 0),
  vegGeneric: m(20, 220, 30, 18, 0.7, 0.3, 40, 18, 0, 0.4, 0.06, 0.06, 0.5, 0.12, 30, 0),
  mushroom: m(5, 318, 3, 9, 0.5, 0.52, 0, 2.1, 0.2, 0.01, 0.08, 0.4, 3.6, 0.1, 17, 0.04),
  avocado: m(7, 485, 12, 29, 0.55, 0.64, 7, 10, 0, 2.07, 0.07, 0.13, 1.74, 0.26, 81, 0),
  apple: m(1, 107, 6, 5, 0.12, 0.04, 3, 4.6, 0, 0.18, 0.02, 0.03, 0.09, 0.04, 3, 0),
  banana: m(1, 358, 5, 27, 0.26, 0.15, 3, 8.7, 0, 0.1, 0.03, 0.07, 0.67, 0.37, 20, 0),
  orange: m(0, 181, 40, 10, 0.1, 0.07, 11, 53, 0, 0.18, 0.09, 0.04, 0.28, 0.06, 30, 0),
  berries: m(1, 153, 16, 13, 0.41, 0.14, 1, 59, 0, 0.29, 0.02, 0.02, 0.39, 0.05, 24, 0),
  fruitGeneric: m(2, 180, 15, 12, 0.3, 0.12, 8, 15, 0, 0.2, 0.03, 0.04, 0.3, 0.08, 12, 0),
  driedFruit: m(11, 749, 50, 41, 1.9, 0.4, 3, 1, 0, 0.1, 0.05, 0.07, 0.8, 0.17, 4, 0),
  almonds: m(1, 733, 269, 270, 3.71, 3.12, 0, 0, 0, 25.6, 0.21, 1.14, 3.62, 0.14, 44, 0),
  walnuts: m(2, 441, 98, 158, 2.91, 3.09, 1, 1.3, 0, 0.7, 0.34, 0.15, 1.13, 0.54, 98, 0),
  nutsGeneric: m(5, 600, 120, 180, 3, 2.5, 1, 0.5, 0, 5, 0.2, 0.2, 1.5, 0.2, 40, 0),
  chia: m(16, 407, 631, 335, 7.72, 4.58, 0, 1.6, 0, 0.5, 0.62, 0.17, 8.83, 0.16, 49, 0),
  seeds: m(9, 645, 78, 325, 5.3, 5, 0, 1.4, 0, 35, 1.48, 0.36, 8.3, 1.35, 227, 0),
  lentils: m(2, 369, 19, 36, 3.3, 1.27, 0, 1.5, 0, 0.11, 0.17, 0.07, 1.06, 0.18, 181, 0),
  chickpeas: m(7, 291, 49, 48, 2.89, 1.53, 1, 1.3, 0, 0.35, 0.12, 0.06, 0.53, 0.14, 172, 0),
  beans: m(2, 403, 35, 45, 2.1, 1, 0, 0.8, 0, 0.03, 0.16, 0.06, 0.55, 0.12, 130, 0),
  tofu: m(7, 121, 201, 30, 1.61, 0.8, 0, 0.1, 0, 0.01, 0.08, 0.05, 0.2, 0.05, 15, 0),
  oil: m(2, 1, 1, 0, 0.56, 0, 0, 0, 0, 14.4, 0, 0, 0, 0, 0, 0),
  butter: m(11, 24, 24, 2, 0.02, 0.09, 684, 0, 1.5, 2.32, 0.01, 0.03, 0.04, 0.01, 3, 0.17),
  sugar: m(1, 2, 1, 0, 0.01, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0),
  candy: m(20, 10, 4, 2, 0.1, 0.05, 0, 0, 0, 0.05, 0, 0, 0, 0, 0, 0),
  soda: m(10, 2, 2, 1, 0.02, 0.01, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0),
  coffee: m(2, 49, 2, 3, 0.01, 0.02, 0, 0, 0, 0, 0, 0, 0.2, 0, 0, 0),
  juice: m(1, 200, 11, 11, 0.2, 0.05, 10, 42, 0, 0.1, 0.07, 0.03, 0.3, 0.05, 24, 0),
  chocolate: m(20, 559, 73, 228, 11.9, 3.3, 2, 0, 0, 0.59, 0.03, 0.08, 1.1, 0.04, 9, 0.23),
  quinoa: m(7, 172, 17, 64, 1.49, 1.09, 0, 0, 0, 0.63, 0.11, 0.11, 0.41, 0.12, 42, 0),
  groats: m(1, 88, 7, 51, 0.8, 0.6, 0, 0, 0, 0.1, 0.08, 0.04, 0.9, 0.08, 14, 0),
  unknown: m(80, 150, 20, 15, 0.6, 0.5, 10, 4, 0, 0.3, 0.04, 0.05, 0.8, 0.08, 12, 0.1),
};

const EXACT: Record<string, FoodMicros> = {
  jajko: P.egg,
  'jajko na twardo': P.egg,
  'jajko na miekko': P.egg,
  'piers z kurczaka': P.chicken,
  'indyk piers': P.turkey,
  'ryz bialy gotowany': P.riceCooked,
  'ryz bialy suchy': P.riceDry,
  'ryz brazowy gotowany': P.riceCooked,
  'ryz brazowy suchy': P.riceDry,
  'platki owsiane': P.oats,
  'platki owsiane suche': P.oats,
  'platki owsiane gorskie': P.oats,
  'platki owsiane instant': P.oats,
  'owsianka na wodzie': P.oats,
  'owsianka na wodzie suche platki': P.oats,
  'owsianka na wodzie gotowana': P.oatmeal,
  'owsianka na mleku 2% gotowana': P.oatmeal,
  'jajecznica na oliwie': P.egg,
  'jajecznica z warzywami na oliwie': P.egg,
  'omlet na oliwie': P.egg,
  'jajko sadzone na oliwie': P.egg,
  'piers z kurczaka smazona na oliwie': P.chicken,
  'tofu smazone na oliwie': P.tofu,
  'dorsz smazony na oliwie': P.whiteFish,
  'losos smazony na oliwie': P.salmon,
  'warzywa smazone na oliwie': P.vegGeneric,
  'cukinia smazona na oliwie': P.vegGeneric,
  'pieczarki smazone na oliwie': P.mushroom,
  'szpinak smazony na oliwie': P.spinach,
  'papryka smazona na oliwie': P.pepper,
  'cebula smazona na oliwie': P.onion,
  'baklazan smazony na oliwie': P.vegGeneric,
  'ziemniaki smazone na oliwie': P.potato,
  'makaron z oliwa': P.pastaCooked,
  'makaron pelnoziarnisty suchy': P.pastaDry,
  'makaron pelnoziarnisty gotowany': P.pastaCooked,
  'chleb pelnoziarnisty': P.breadWhole,
  'twarog chudy': P.cottage,
  'jogurt naturalny 2%': P.yogurt,
  'mleko 2%': P.milk,
  'ser zolty': P.cheeseHard,
  'tunczyk w sosie wlasnym': P.tuna,
  losos: P.salmon,
  'wolowina chuda': P.beef,
  'schab wieprzowy': P.pork,
  'soczewica gotowana': P.lentils,
  'ciecierzyca gotowana': P.chickpeas,
  'fasola czerwona gotowana': P.beans,
  tofu: P.tofu,
  brokul: P.broccoli,
  marchew: P.carrot,
  pomidor: P.tomato,
  ogorek: P.cucumber,
  'papryka czerwona': P.pepper,
  awokado: P.avocado,
  jablko: P.apple,
  banan: P.banana,
  pomarancza: P.orange,
  truskawki: P.berries,
  borowki: P.berries,
  'orzechy wloskie': P.walnuts,
  migdaly: P.almonds,
  'nasiona chia': P.chia,
  'ziemniaki gotowane': P.potato,
  bataty: P.sweetPotato,
  'oliwa z oliwek': P.oil,
  'ser feta': P.cheeseSoft,
};

const RULES: Array<[RegExp, FoodMicros]> = [
  [/\bchia\b/, P.chia],
  [/siemie lniane|nasiona lnu|linseed|flax|nasiona konopi|hemp|sezam|slonecznik|pestki|mak\b|nasiona/, P.seeds],
  [/otreby|platki owsiane|oat flakes|rolled oats|muesli|musli|granola|owsianka.*suche|suche platki|dry oats|owsianka na wodzie(?!.*gotowan)/, P.oats],
  [/owsianka|oatmeal|porridge/, P.oatmeal],
  [/watroba|watrobka|liver/, P.liver],
  [/losos|makrela|sardyn|sledz|pstrag|szprot|eel|wegorz|tlusta ryb/, P.salmon],
  [/tunczyk|tuna/, P.tuna],
  [/krewet|shrimp|krab|homar|malze|ostrygi|kalmar|osmiornic|surimi|owoce morza/, P.shrimp],
  [/dorsz|mintaj|halibut|sandacz|karp|tilapia|sola|fladra|morszczuk|czarniak|ryba |fish |sushi|sashimi|paluszki rybne/, P.whiteFish],
  [/jajko|jajo|bialko jajka|zoltko|jajecznica|omlet|egg\b/, P.egg],
  [/szynka|kielbasa|parow|salami|boczek|kabanos|pasztet|mielon|bekon|baleron|chorizo|mortadela|prosciutto|pepperoni|kaszanka/, P.processedMeat],
  [/indyk|turkey/, P.turkey],
  [/kurczak|drobi|nuggets|gyros|piers z|skrzydel|udo z kurczaka/, P.chicken],
  [/wolow|stek|antrykot|rostbef|gulasz|tatar|beef/, P.beef],
  [/wieprz|schab|karkow|poledw|zeberka|golonka|schabowy/, P.pork],
  [/kaczka|ges |krolik|jagnie|baran|cielec|dzik|sarna|jelen/, P.beef],
  [/platki kukurydziane|platki zytnie|platki jaglane|platki gryczane/, P.oats],
  [/quinoa|komosa|amarantus/, P.quinoa],
  [/kasza|kuskus|bulgur|peczak/, P.groats],
  [/ryz.*suchy|brown rice(?!.*cook)/, P.riceDry],
  [/ryz|rice |risotto|paella/, P.riceCooked],
  [/makaron.*gotowany|spaghetti.*gotowany|penne.*gotowany/, P.pastaCooked],
  [/makaron|spaghetti|penne|lasagne/, P.pastaDry],
  [/chleb pelnoziarnisty|chleb razowy|chleb zytni|graham|wieloziernisty/, P.breadWhole],
  [/chleb|bulka|bagietka|kajzerka|pita|naan|bagel|ciabatta|tortilla|focaccia/, P.bread],
  [/ziemniak|frytki|chipsy ziemniaczane|puree|kopytka|pyzy|placki ziemniaczane/, P.potato],
  [/batat|sweet potato/, P.sweetPotato],
  [/szpinak|spinach/, P.spinach],
  [/jarmuz|kale/, P.kale],
  [/brokul|broccoli/, P.broccoli],
  [/marchew|carrot/, P.carrot],
  [/papryka|bell pepper|jalapeno/, P.pepper],
  [/pomidor|tomato|passata|koncentrat pomidorowy/, P.tomato],
  [/ogorek|cucumber|mizeria/, P.cucumber],
  [/salata|salat|rukola|roszponka|endywia|cykoria|mix salat|lettuce/, P.lettuce],
  [/kapusta|bigos|golabki|kapusniak/, P.cabbage],
  [/cebula|szalotka|czosnek|por\b|onion/, P.onion],
  [/grzyb|pieczark|boczniak|shitake|kurki|borowik/, P.mushroom],
  [/awokado|avocado/, P.avocado],
  [/migdal|almond/, P.almonds],
  [/orzech wlos|walnut/, P.walnuts],
  [/orzech|orzesz|pistacj|nerkow|pekan|laskow|makadamia|cashew|mieszanka studencka/, P.nutsGeneric],
  [/soczewica|lentil/, P.lentils],
  [/ciecierzyca|chickpea|hummus|falafel/, P.chickpeas],
  [/fasola|fasolka|bean|edamame|bob |groch/, P.beans],
  [/tofu|tempeh|seitan|burger roslinny/, P.tofu],
  [/parmezan|cheddar|gouda|ser zolty|ser twardy/, P.cheeseHard],
  [/feta|camembert|brie|halloumi|mozzarella|burrata|mascarpone|ricotta/, P.cheeseSoft],
  [/twarog|skyr|serek wiejski|cottage/, P.cottage],
  [/jogurt|kefir|maslank|labneh/, P.yogurt],
  [/mleko |napoj owsiany|napoj migdalowy|mleko sojowe|mleko kokosowe/, P.milk],
  [/^(oliwa|olej)\b|oliwa z oliwek|oliwa extra|smalec|ghee|margaryna/, P.oil],
  [/maslo extra|maslo klarowane|maslo\b|butter/, P.butter],
  [/czekolada|nutella|kakao/, P.chocolate],
  [/jablko|gruszka/, P.apple],
  [/banan/, P.banana],
  [/pomarancz|grejpfrut|cytryna|limonka|mandarynk|pomelo/, P.orange],
  [/truskawk|malin|borow|jezyn|jagod|porzeczk|aronia|zurawina/, P.berries],
  [/suszon|rodzyn|daktyl|figi/, P.driedFruit],
  [/winogron|kiwi|brzoskwini|sliwka|wisni|czeresn|morel|ananas|mango|arbuz|melon|granat|nektarynk|papaja/, P.fruitGeneric],
  [/sok |smoothie|koktajl owocowy/, P.juice],
  [/kawa |herbata|espresso|flat white|cappuccino|latte/, P.coffee],
  [/coca-cola|pepsi|sprite|fanta|red bull|monster|tonik|lemoniada|woda |piwo |wino |wodka|whisky/, P.soda],
  [/cukier |erytrytol|ksylitol|stewia|syrop|miod\b/, P.sugar],
  [/tic tac|mentos|halls |landrynki|lizak|zelki|haribo|pianki|irysy|krowki/, P.candy],
  [/szparag|dynia|seler|pietruszka|rzodkiew|brukselk|kukurydza|groszek|kalafior|cukinia|baklaz|burak|kalarepa/, P.vegGeneric],
  [/warzyw|surowka|salatka|zupa |krem z|gazpacho|minestrone/, P.vegGeneric],
  [/ser |fromage|almette/, P.cheeseSoft],
];

export function sanitizeMicros(value?: Partial<FoodMicros> | null): Partial<FoodMicros> {
  if (!value) return {};
  const next: Partial<FoodMicros> = {};
  for (const key of FOOD_MICRO_KEYS) {
    const n = value[key];
    if (typeof n === 'number' && Number.isFinite(n) && n >= 0) next[key] = n;
  }
  return next;
}

export function hasMicros(value?: Partial<FoodMicros> | null): boolean {
  return FOOD_MICRO_KEYS.some((key) => typeof value?.[key] === 'number' && Number.isFinite(value[key]));
}

export function microsPer100g(name: string): Partial<FoodMicros> {
  const n = fold(name);
  if (!n) return {};
  if (n in EXACT) return EXACT[n];
  for (const [pattern, profile] of RULES) {
    if (pattern.test(n)) return profile;
  }
  return P.unknown;
}

export function resolveMicros(product: { name: string; micros?: Partial<FoodMicros> }): Partial<FoodMicros> {
  return { ...microsPer100g(product.name), ...sanitizeMicros(product.micros) };
}
