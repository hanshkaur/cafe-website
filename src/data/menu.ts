import coffeeImg from "@/assets/menu-coffee.jpg";
import cappuccinoImg from "@/assets/menu-cappuccino.jpg";
import latteImg from "@/assets/menu-latte.jpg";
import americanoImg from "@/assets/menu-americano.jpg";
import orangeImg from "@/assets/menu-orange.jpg";
import mangoImg from "@/assets/menu-mango.jpg";
import greenImg from "@/assets/menu-green.jpg";
import brownieImg from "@/assets/menu-brownie.jpg";
import tiramisuImg from "@/assets/menu-tiramisu.jpg";
import almondCroissantImg from "@/assets/menu-almond-croissant.jpg";
import icedLatteImg from "@/assets/menu-iced-latte.jpg";
import icedAmericanoImg from "@/assets/menu-iced-americano.jpg";
import mochaImg from "@/assets/menu-mocha.jpg";
import affogatoImg from "@/assets/menu-affogato.jpg";
import masalaChaiImg from "@/assets/menu-masala-chai.jpg";
import earlGreyImg from "@/assets/menu-earl-grey.jpg";
import matchaLatteImg from "@/assets/menu-matcha-latte.jpg";
import hotChocolateImg from "@/assets/menu-hot-chocolate.jpg";
import croissantImg from "@/assets/menu-croissant.jpg";
import wafflesImg from "@/assets/menu-waffles.jpg";
import eggsFlorentineImg from "@/assets/menu-eggs-florentine.jpg";
import grilledSandwichImg from "@/assets/menu-grilled-sandwich.jpg";
import chickenPaniniImg from "@/assets/menu-chicken-panini.jpg";
import capreseCiabattaImg from "@/assets/menu-caprese-ciabatta.jpg";
import garlicBreadImg from "@/assets/menu-garlic-bread.jpg";
import truffleFriesImg from "@/assets/menu-truffle-fries.jpg";
import cheeseBoardImg from "@/assets/menu-cheese-board.jpg";
import pumpkinSpiceLatteImg from "@/assets/menu-pumpkin-spice-latte.jpg";
import maplePecanBunImg from "@/assets/menu-maple-pecan-bun.jpg";
import spicedCiderImg from "@/assets/menu-spiced-cider.jpg";
import coldbrewImg from "@/assets/menu-coldbrew.jpg";
import toastImg from "@/assets/menu-toast.jpg";
import dessertImg from "@/assets/menu-dessert.jpg";

export type MenuItem = {
  name: string;
  description: string;
  price: string;
  image?: string;
  badge?: string;
};

export type MenuCategory = {
  id: string;
  label: string;
  blurb: string;
  items: MenuItem[];
};

export const menu: MenuCategory[] = [
  {
    id: "hot-coffee",
    label: "Hot Coffee",
    blurb: "Single-origin beans, pulled and poured with patience.",
    items: [
      { name: "Espresso", description: "A bold, velvety shot of our house blend.", price: "$3.50", image: coffeeImg },
      { name: "Cappuccino", description: "Espresso, steamed milk, and a cloud of silky foam.", price: "$4.80", image: cappuccinoImg, badge: "Signature" },
      { name: "Latte", description: "Smooth espresso layered with creamy textured milk.", price: "$4.95", image: latteImg },
      { name: "Americano", description: "Espresso lengthened with hot water for a clean finish.", price: "$4.20", image: americanoImg },
      { name: "Mocha", description: "Espresso, single-origin chocolate, steamed milk.", price: "$5.40", image: mochaImg },
    ],
  },
  {
    id: "cold-coffee",
    label: "Cold Coffee",
    blurb: "Cold brewed slowly. Chilled to perfection.",
    items: [
      { name: "Cold Brew", description: "Steeped 18 hours for a naturally sweet, smooth cup.", price: "$5.20", image: coldbrewImg, badge: "House Favorite" },
      { name: "Iced Latte", description: "Espresso over ice with cold milk swirl.", price: "$5.10", image: icedLatteImg },
      { name: "Iced Americano", description: "Chilled, crisp, and refreshing.", price: "$4.60", image: icedAmericanoImg },
      { name: "Affogato", description: "Espresso poured over vanilla bean gelato.", price: "$6.20", image: affogatoImg },
    ],
  },
  {
    id: "tea",
    label: "Tea & Beverages",
    blurb: "Loose-leaf infusions and warming classics.",
    items: [
      { name: "Masala Chai", description: "House-spiced black tea with frothed milk.", price: "$4.50", image: masalaChaiImg },
      { name: "Earl Grey", description: "Bergamot-kissed black tea, served in fine china.", price: "$4.20", image: earlGreyImg },
      { name: "Matcha Latte", description: "Stone-ground Uji matcha with steamed milk.", price: "$5.40", image: matchaLatteImg },
      { name: "Hot Chocolate", description: "Belgian dark chocolate, slow-melted in milk.", price: "$5.10", image: hotChocolateImg },
    ],
  },
  {
    id: "breakfast",
    label: "Breakfast",
    blurb: "Mornings deserve to feel a little luxurious.",
    items: [
      { name: "Avocado Toast", description: "Sourdough, smashed avocado, poached egg, microgreens.", price: "$9.80", image: toastImg, badge: "Bestseller" },
      { name: "Buttery Croissant", description: "Flaky, golden, baked in-house at dawn.", price: "$4.20", image: croissantImg },
      { name: "Belgian Waffles", description: "Crisp waffles, maple syrup, fresh berries.", price: "$11.50", image: wafflesImg },
      { name: "Eggs Florentine", description: "Poached eggs on spinach with hollandaise.", price: "$12.40", image: eggsFlorentineImg },
    ],
  },
  {
    id: "sandwiches",
    label: "Sandwiches",
    blurb: "Pressed, toasted, layered with love.",
    items: [
      { name: "Grilled Sandwich", description: "Aged cheddar, tomato, basil, on sourdough.", price: "$8.50", image: grilledSandwichImg },
      { name: "Chicken Pesto Panini", description: "Roast chicken, basil pesto, mozzarella.", price: "$10.20", image: chickenPaniniImg },
      { name: "Caprese Ciabatta", description: "Buffalo mozzarella, tomato, balsamic glaze.", price: "$9.40", image: capreseCiabattaImg },
    ],
  },
  {
    id: "snacks",
    label: "Snacks",
    blurb: "Small bites to share — or not.",
    items: [
      { name: "Garlic Bread", description: "Toasted baguette, garlic butter, parsley.", price: "$5.80", image: garlicBreadImg },
      { name: "Truffle Fries", description: "Hand-cut, dusted with parmesan and truffle oil.", price: "$7.40", image: truffleFriesImg },
      { name: "Cheese Board", description: "Three cheeses, fig jam, honey, walnuts.", price: "$14.50", image: cheeseBoardImg },
    ],
  },
  {
    id: "desserts",
    label: "Desserts",
    blurb: "Pastry, patience, and a little drama.",
    items: [
      { name: "Chocolate Brownie", description: "Dense fudge brownie, sea salt finish.", price: "$5.20", image: brownieImg },
      { name: "Berry Cheesecake", description: "Classic NY cheesecake with wild berry compote.", price: "$6.80", image: dessertImg, badge: "Signature" },
      { name: "Tiramisu", description: "Layered mascarpone, espresso, cocoa.", price: "$6.50", image: tiramisuImg },
      { name: "Almond Croissant", description: "Twice-baked with frangipane and toasted almonds.", price: "$5.40", image: almondCroissantImg },
    ],
  },
  {
    id: "juices",
    label: "Fresh Juices",
    blurb: "Cold-pressed daily. Nothing from a carton.",
    items: [
      { name: "Fresh Orange Juice", description: "Cold-pressed in-house each morning.", price: "$5.20", image: orangeImg },
      { name: "Mango Smoothie", description: "Alphonso mango, yogurt, honey.", price: "$6.40", image: mangoImg },
      { name: "Green Glow", description: "Apple, cucumber, mint, lime, kale.", price: "$6.20", image: greenImg },
    ],
  },
  {
    id: "seasonal",
    label: "Seasonal Specials",
    blurb: "What we're loving right now.",
    items: [
      { name: "Pumpkin Spice Latte", description: "Espresso, pumpkin spice, frothed milk, cinnamon dust.", price: "$5.80", badge: "Limited", image: pumpkinSpiceLatteImg },
      { name: "Maple Pecan Bun", description: "Buttery brioche, maple glaze, candied pecans.", price: "$5.40", image: maplePecanBunImg },
      { name: "Spiced Cider", description: "Warm apple cider with star anise and clove.", price: "$5.10", image: spicedCiderImg },
    ],
  },
];

export const featuredItems = [
  menu[0].items[1], // Cappuccino
  menu[1].items[0], // Cold Brew
  menu[3].items[0], // Avocado Toast
  menu[6].items[1], // Berry Cheesecake
];

/** Turn a dish name into a URL-safe slug, e.g. "Iced Latte" → "iced-latte". */
export function slugify(name: string): string {
  return name
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** Find a dish (and its category) by slug for the detail page. */
export function getDishBySlug(
  slug: string,
): { item: MenuItem; category: MenuCategory } | undefined {
  for (const category of menu) {
    for (const item of category.items) {
      if (slugify(item.name) === slug) return { item, category };
    }
  }
  return undefined;
}
