import type { Drink, DrinkMatch, IngredientCategory } from '@/types/drinks';
export type { Difficulty, Drink, Ingredient, IngredientCategory } from '@/types/drinks';

export const INGREDIENT_CATEGORIES: { name: IngredientCategory; items: string[] }[] = [
  {
    name: "Spirits",
    items: ["Vodka", "Gin", "White Rum", "Dark Rum", "Tequila", "Mezcal", "Bourbon", "Rye Whiskey", "Scotch", "Brandy", "Cognac"],
  },
  {
    name: "Liqueurs",
    items: ["Triple Sec", "Cointreau", "Kahlúa", "Amaretto", "Campari", "Aperol", "Baileys", "Blue Curaçao", "Chartreuse", "Maraschino Liqueur", "St-Germain"],
  },
  {
    name: "Mixers",
    items: ["Tonic Water", "Soda Water", "Cola", "Ginger Beer", "Ginger Ale", "Coconut Cream", "Cream", "Coffee", "Espresso"],
  },
  {
    name: "Juices",
    items: ["Lime Juice", "Lemon Juice", "Orange Juice", "Pineapple Juice", "Cranberry Juice", "Grapefruit Juice", "Tomato Juice"],
  },
  {
    name: "Syrups",
    items: ["Simple Syrup", "Grenadine", "Agave Syrup", "Honey Syrup", "Orgeat"],
  },
  {
    name: "Fruits",
    items: ["Lime", "Lemon", "Orange", "Strawberry", "Pineapple", "Watermelon", "Peach", "Passion Fruit"],
  },
  {
    name: "Herbs",
    items: ["Mint", "Basil", "Rosemary", "Thyme"],
  },
  {
    name: "Garnishes",
    items: ["Maraschino Cherry", "Olive", "Cocktail Onion", "Salt Rim", "Sugar Rim", "Angostura Bitters", "Orange Bitters"],
  },
];

export const ALL_INGREDIENTS = INGREDIENT_CATEGORIES.flatMap(c => c.items);

export const QUICK_SELECT = [
  "Vodka", "Gin", "White Rum", "Tequila", "Bourbon", 
  "Lime Juice", "Lemon Juice", "Mint", "Simple Syrup", "Tonic Water",
];

export const DRINKS: Drink[] = [
  {
    id: "mojito",
    name: "Mojito",
    description: "A refreshing Cuban classic with mint, lime, and rum.",
    ingredients: [
      { name: "White Rum", amount: "2 oz", category: "Spirits" },
      { name: "Lime Juice", amount: "1 oz", category: "Juices" },
      { name: "Simple Syrup", amount: "0.75 oz", category: "Syrups" },
      { name: "Mint", amount: "8 leaves", category: "Herbs" },
      { name: "Soda Water", amount: "Top", category: "Mixers" },
    ],
    instructions: [
      "Gently muddle mint leaves with simple syrup in a shaker.",
      "Add rum and lime juice with ice.",
      "Shake briefly and strain into a highball glass filled with crushed ice.",
      "Top with soda water and stir gently.",
    ],
    glass: "Highball",
    prepTime: "4 min",
    difficulty: "Easy",
    garnish: "Mint sprig and lime wheel",
    tips: "Don't over-muddle the mint — you want the oils, not bitter chlorophyll.",
    categories: ["Classic Cocktails", "Tropical", "Party Drinks"],
    color: "from-green-500 to-emerald-700",
  },
  {
    id: "margarita",
    name: "Margarita",
    description: "The quintessential tequila sour — sharp, bright, and perfectly balanced.",
    ingredients: [
      { name: "Tequila", amount: "2 oz", category: "Spirits" },
      { name: "Lime Juice", amount: "1 oz", category: "Juices" },
      { name: "Cointreau", amount: "0.75 oz", category: "Liqueurs" },
      { name: "Agave Syrup", amount: "0.5 oz", category: "Syrups" },
    ],
    instructions: [
      "Rim half the glass with salt if desired.",
      "Combine all ingredients in a shaker with ice.",
      "Shake vigorously for 12 seconds.",
      "Strain into a rocks glass over fresh ice.",
    ],
    glass: "Rocks",
    prepTime: "3 min",
    difficulty: "Easy",
    garnish: "Lime wheel, optional salt rim",
    tips: "Use fresh lime juice — bottled won't cut it. Shake hard to get proper dilution.",
    categories: ["Classic Cocktails", "Party Drinks"],
    color: "from-lime-400 to-yellow-500",
  },
  {
    id: "negroni",
    name: "Negroni",
    description: "A bittersweet Italian aperitif — bold, complex, and timeless.",
    ingredients: [
      { name: "Gin", amount: "1 oz", category: "Spirits" },
      { name: "Campari", amount: "1 oz", category: "Liqueurs" },
      { name: "Sweet Vermouth", amount: "1 oz", category: "Liqueurs" },
    ],
    instructions: [
      "Add all ingredients to a mixing glass with ice.",
      "Stir for 30 seconds until well-chilled.",
      "Strain into a rocks glass over a large ice cube.",
    ],
    glass: "Rocks",
    prepTime: "2 min",
    difficulty: "Easy",
    garnish: "Orange peel, expressed",
    tips: "The quality of your vermouth matters enormously. Keep it refrigerated.",
    categories: ["Classic Cocktails"],
    color: "from-red-600 to-orange-500",
  },
  {
    id: "whiskey-sour",
    name: "Whiskey Sour",
    description: "A perfectly balanced sour with rich bourbon warmth.",
    ingredients: [
      { name: "Bourbon", amount: "2 oz", category: "Spirits" },
      { name: "Lemon Juice", amount: "0.75 oz", category: "Juices" },
      { name: "Simple Syrup", amount: "0.75 oz", category: "Syrups" },
      { name: "Angostura Bitters", amount: "2 dashes", category: "Garnishes" },
    ],
    instructions: [
      "Combine bourbon, lemon juice, and simple syrup in a shaker with ice.",
      "Shake vigorously for 15 seconds.",
      "Strain into a rocks glass over fresh ice.",
      "Dash bitters on top.",
    ],
    glass: "Rocks",
    prepTime: "3 min",
    difficulty: "Easy",
    garnish: "Lemon wheel and cherry",
    tips: "Add an egg white for a silky, foamy texture (dry shake first, then with ice).",
    categories: ["Classic Cocktails"],
    color: "from-amber-600 to-yellow-700",
  },
  {
    id: "gin-tonic",
    name: "Gin & Tonic",
    description: "Crisp, aromatic, and endlessly customizable.",
    ingredients: [
      { name: "Gin", amount: "2 oz", category: "Spirits" },
      { name: "Tonic Water", amount: "4 oz", category: "Mixers" },
    ],
    instructions: [
      "Fill a copa or highball glass with ice.",
      "Pour gin over ice.",
      "Slowly add tonic water.",
      "Gently stir once to combine.",
    ],
    glass: "Copa / Highball",
    prepTime: "1 min",
    difficulty: "Easy",
    garnish: "Lime wedge or cucumber ribbon",
    categories: ["Classic Cocktails", "Party Drinks"],
    color: "from-cyan-400 to-blue-500",
  },
  {
    id: "moscow-mule",
    name: "Moscow Mule",
    description: "Spicy ginger, sharp lime, and cold vodka in a copper mug.",
    ingredients: [
      { name: "Vodka", amount: "2 oz", category: "Spirits" },
      { name: "Lime Juice", amount: "0.75 oz", category: "Juices" },
      { name: "Ginger Beer", amount: "4 oz", category: "Mixers" },
    ],
    instructions: [
      "Fill a copper mug or highball glass with ice.",
      "Add vodka and lime juice.",
      "Top with ginger beer and stir gently.",
    ],
    glass: "Copper Mug",
    prepTime: "2 min",
    difficulty: "Easy",
    garnish: "Lime wheel and mint sprig",
    categories: ["Classic Cocktails", "Party Drinks"],
    color: "from-amber-400 to-orange-300",
  },
  {
    id: "daiquiri",
    name: "Daiquiri",
    description: "The template for all sours — simple, elegant, devastating.",
    ingredients: [
      { name: "White Rum", amount: "2 oz", category: "Spirits" },
      { name: "Lime Juice", amount: "1 oz", category: "Juices" },
      { name: "Simple Syrup", amount: "0.75 oz", category: "Syrups" },
    ],
    instructions: [
      "Combine all ingredients in a shaker with ice.",
      "Shake hard for 12 seconds.",
      "Double-strain into a chilled coupe glass.",
    ],
    glass: "Coupe",
    prepTime: "3 min",
    difficulty: "Easy",
    garnish: "Lime wheel",
    tips: "This is not a frozen slushie. A proper Daiquiri is shaken and served up.",
    categories: ["Classic Cocktails", "Tropical"],
    color: "from-lime-300 to-green-400",
  },
  {
    id: "old-fashioned",
    name: "Old Fashioned",
    description: "The original cocktail. Bourbon, sugar, bitters — nothing more.",
    ingredients: [
      { name: "Bourbon", amount: "2 oz", category: "Spirits" },
      { name: "Simple Syrup", amount: "0.25 oz", category: "Syrups" },
      { name: "Angostura Bitters", amount: "3 dashes", category: "Garnishes" },
    ],
    instructions: [
      "Add simple syrup and bitters to a rocks glass.",
      "Add a large ice cube.",
      "Pour bourbon over ice and stir for 20 seconds.",
      "Express an orange peel over the glass and drop it in.",
    ],
    glass: "Rocks",
    prepTime: "2 min",
    difficulty: "Easy",
    garnish: "Orange peel and cherry",
    tips: "Use a large, clear ice cube — it melts slower and looks stunning.",
    categories: ["Classic Cocktails"],
    color: "from-amber-700 to-orange-900",
  },
  {
    id: "pina-colada",
    name: "Piña Colada",
    description: "A tropical escape in a glass — creamy, sweet, and sun-soaked.",
    ingredients: [
      { name: "White Rum", amount: "2 oz", category: "Spirits" },
      { name: "Coconut Cream", amount: "2 oz", category: "Mixers" },
      { name: "Pineapple Juice", amount: "3 oz", category: "Juices" },
    ],
    instructions: [
      "Combine all ingredients in a blender with a cup of ice.",
      "Blend until smooth.",
      "Pour into a hurricane glass.",
    ],
    glass: "Hurricane",
    prepTime: "3 min",
    difficulty: "Easy",
    garnish: "Pineapple wedge and cherry",
    categories: ["Tropical", "Party Drinks"],
    color: "from-yellow-200 to-orange-300",
  },
  {
    id: "espresso-martini",
    name: "Espresso Martini",
    description: "Caffeinated elegance — the after-dinner showstopper.",
    ingredients: [
      { name: "Vodka", amount: "2 oz", category: "Spirits" },
      { name: "Kahlúa", amount: "0.75 oz", category: "Liqueurs" },
      { name: "Espresso", amount: "1 oz (fresh)", category: "Mixers" },
      { name: "Simple Syrup", amount: "0.25 oz", category: "Syrups" },
    ],
    instructions: [
      "Brew a fresh shot of espresso and let it cool slightly.",
      "Combine all ingredients in a shaker with ice.",
      "Shake vigorously for 15 seconds — you want a thick foam.",
      "Double-strain into a chilled coupe glass.",
    ],
    glass: "Coupe",
    prepTime: "5 min",
    difficulty: "Medium",
    garnish: "Three coffee beans",
    tips: "The espresso must be fresh for proper foam. Cold brew won't work here.",
    categories: ["Trending Drinks"],
    color: "from-amber-900 to-stone-800",
  },
  {
    id: "aperol-spritz",
    name: "Aperol Spritz",
    description: "The golden hour in a glass — bitter, bubbly, and effortless.",
    ingredients: [
      { name: "Aperol", amount: "2 oz", category: "Liqueurs" },
      { name: "Soda Water", amount: "1 oz", category: "Mixers" },
    ],
    instructions: [
      "Fill a large wine glass with ice.",
      "Add Aperol.",
      "Top with prosecco (if available) or soda water.",
      "Add a splash of soda water and stir gently.",
    ],
    glass: "Wine Glass",
    prepTime: "1 min",
    difficulty: "Easy",
    garnish: "Orange slice",
    categories: ["Trending Drinks", "Seasonal"],
    color: "from-orange-400 to-red-400",
  },
  {
    id: "virgin-mojito",
    name: "Virgin Mojito",
    description: "All the refreshment, none of the spirits.",
    ingredients: [
      { name: "Lime Juice", amount: "1 oz", category: "Juices" },
      { name: "Simple Syrup", amount: "0.75 oz", category: "Syrups" },
      { name: "Mint", amount: "8 leaves", category: "Herbs" },
      { name: "Soda Water", amount: "Top", category: "Mixers" },
    ],
    instructions: [
      "Muddle mint with simple syrup gently.",
      "Add lime juice and ice.",
      "Top with soda water and stir.",
    ],
    glass: "Highball",
    prepTime: "3 min",
    difficulty: "Easy",
    garnish: "Mint sprig and lime wheel",
    categories: ["Mocktails"],
    color: "from-green-400 to-teal-400",
  },
];

export const EXPLORE_CATEGORIES = [
  "Classic Cocktails",
  "Trending Drinks",
  "Tropical",
  "Party Drinks",
  "Seasonal",
  "Mocktails",
];

export function matchDrinks(selectedIngredients: string[]): DrinkMatch[] {
  const selected = new Set(selectedIngredients.map(i => i.toLowerCase()));
  
  return DRINKS.map(drink => {
    const missing = drink.ingredients
      .filter(i => !selected.has(i.name.toLowerCase()))
      .map(i => i.name);
    return { drink, missing };
  })
    .filter(r => r.missing.length <= 2)
    .sort((a, b) => a.missing.length - b.missing.length)
    .slice(0, 12);
}
