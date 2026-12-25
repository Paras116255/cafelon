/**
 * Café menu.
 *
 * SOURCE: "Menu List.xlsx" (what is served) and "Cafe Selling Price List.xlsx"
 * (drink prices) in the project root. Prices are in rupees. Obvious typing slips
 * in the sheets, such as "Frapee", are corrected here.
 *
 * To edit: change a line below. A price is one number, or [300 ml, 450 ml] in
 * sections with `columns`. Leave the price out and the page shows "Ask us".
 */

export type Price = number | [number, number];

export type MenuItem = {
  name: string;
  price?: Price;
  description?: string;
};

export type MenuSection = {
  title: string;
  columns?: [string, string];
  items: MenuItem[];
};

export type MenuChapter = {
  id: string;
  title: string;
  intro: string;
  image: { src: string; alt: string };
  sections: MenuSection[];
};

const SIZES: [string, string] = ["300 ml", "450 ml"];

const item = (name: string, price?: Price, description?: string): MenuItem => ({
  name,
  price,
  description,
});

export const menu: MenuChapter[] = [
  {
    id: "coffee",
    title: "Coffee",
    intro: "Short and black, long and milky, or gently spiced.",
    image: { src: "/images/espresso.jpg", alt: "Two glasses filling with espresso" },
    sections: [
      {
        title: "Hot beverages",
        columns: SIZES,
        items: [
          item("Espresso (Single Shot)", [119, 149]),
          item("Doppio", [149, 149]),
          item("Americano", [209, 249]),
          item("Cappuccino", [219, 269]),
          item("Latte", [219, 269]),
          item("Flat White", [229, 279]),
          item("Mocha", [239, 289]),
          item("Hot Chocolate", [239, 289]),
          item("Spiced Latte"),
          item("Spiced Cappuccino", [239, 289]),
          item("Hazelnut Latte", [249, 299]),
          item("Caramel Latte", [249, 299]),
          item("Vanilla Latte", [249, 299]),
          item("Irish Latte", [249, 299]),
          item("Caramel Macchiato", [259, 309]),
          item("Cortado", [219, 249]),
        ],
      },
    ],
  },
  {
    id: "iced-coffee",
    title: "Iced & Brewed",
    intro: "Poured over ice, or brewed without hurry.",
    image: { src: "/images/iced-coffee.jpg", alt: "Iced coffee with milk swirling through the glass" },
    sections: [
      {
        title: "Iced beverages",
        columns: SIZES,
        items: [
          item("Iced Americano", [209, 249]),
          item("Iced Café Latte", [219, 269]),
          item("Iced Vanilla Latte", [249, 299]),
          item("Iced Hazelnut Latte", [249, 299]),
          item("Iced Caramel Latte", [249, 299]),
          item("Iced Irish Latte", [249, 299]),
          item("Iced Mocha", [239, 289]),
          item("Vietnamese Cold Coffee", [239, 289]),
          item("Iced Coconut Latte", [239, 289]),
        ],
      },
      {
        title: "Brewed coffee",
        columns: SIZES,
        items: [
          item("Cold Brew", [219, 249]),
          item("Cold Brew Ginger Ale", [219, 299]),
          item("Tonic Water Cold Brew", [249, 299]),
          item("Vanilla Cream Cold Brew", [249, 299]),
          item("Pour Over Coffee", [279, 319]),
          item("French Press", [279, 319]),
          item("Orange Cold Brew", [249, 299]),
        ],
      },
    ],
  },
  {
    id: "frappes-shakes",
    title: "Frappes & Shakes",
    intro: "Blended, thick and a little indulgent.",
    image: { src: "/images/shake.jpg", alt: "Chocolate shake topped with cream and shavings" },
    sections: [
      {
        title: "Frappes",
        columns: SIZES,
        items: [
          item("Coffee Frappe", [239, 289]),
          item("Hazelnut Frappe", [259, 309]),
          item("Caramel Frappe", [259, 309]),
          item("Vanilla Frappe", [259, 309]),
          item("Irish Frappe", [259, 309]),
          item("Mocha Frappe", [269, 319]),
          item("Tiramisu Frappe", [259, 309]),
          item("Java Chip Frappe", [279, 319]),
        ],
      },
      {
        title: "Milkshakes",
        columns: SIZES,
        items: [
          item("Biscoff Cookie Milkshake", [279, 319]),
          item("Salted Caramel Shake", [279, 319]),
          item("Mixed Berry Shake", [279, 319]),
          item("Cookies & Cream Shake", [279, 319]),
        ],
      },
      {
        title: "Protein shakes",
        items: [
          item("Banana Peanut Butter Power"),
          item("Chocolate Almond Blast"),
          item("Dates & Walnut Energy"),
        ],
      },
    ],
  },
  {
    id: "matcha-tea",
    title: "Matcha & Iced Tea",
    intro: "For the days that ask for something gentler.",
    image: { src: "/images/matcha.jpg", alt: "Iced matcha layered over milk in a glass" },
    sections: [
      {
        title: "Matcha",
        columns: SIZES,
        items: [
          item("Espresso Matcha Fusion", [289, 319]),
          item("Matcha Cold Foam Latte", [249, 289]),
          item("Matcha Latte", [269, 319]),
          item("Ube Latte", [219, 249]),
        ],
      },
      {
        title: "Iced teas and coolers",
        columns: SIZES,
        items: [
          item("Yuzu Iced Tea", [189, 209]),
          item("Brewed Iced Tea"),
          item("Rose Petal Iced Tea", [189, 209]),
          item("Mint Mojito", [189, 209]),
          item("Peach Barrel Iced Tea", [189, 209]),
          item("Cranberry 2.0", [189, 209]),
          item("Lychee Espresso Fizz", [189, 209]),
          item("Blue Tea", [179, 199]),
          item("Green Honey Tea", [189, 209]),
          item("Hibiscus Tea", [179, 209]),
        ],
      },
    ],
  },
  {
    id: "starters-salads",
    title: "Starters & Salads",
    intro: "To share, or not.",
    image: { src: "/images/fries.jpg", alt: "Fries in a wire basket" },
    sections: [
      {
        title: "Starters",
        items: [
          item("Bruschetta", 395),
          item("Garlic Tide Prawns", 450),
          item("Golden State Crunch", 450),
          item("Peri Peri Chicken Wings", 350),
          item("Cheesy Affair", 350),
          item("Baja Crunch Tacos", 450),
          item("Classic Golden Sticks", 250),
          item("Garlic Crush", 450),
          item("Inferno Fries", 300),
          item("Ocean Pops", 450),
          item("Calamari Tempest", 450),
          item("Truffle Royale Fries", 350),
          item("Pacific Zest", 450),
        ],
      },
      {
        title: "Salads",
        items: [
          item("Classic Caesar", 450),
          item("Greek", 495),
          item("Caprese", 495),
          item("Cobb", 495),
          item("Chef's Special", 520),
        ],
      },
    ],
  },
  {
    id: "sandwiches-burgers",
    title: "Sandwiches & Burgers",
    intro: "Generously filled, neatly wrapped.",
    image: { src: "/images/toast.jpg", alt: "Toasted bread with avocado and herbs on a dark plate" },
    sections: [
      {
        title: "Sandwiches and wraps",
        items: [
          item("Caesar Royale Wrap", 495),
          item("Mediterranean Soul Wrap", 495, "Falafel"),
          item("Paneer Affair Wrap", 495),
          item("Garden Symphony", 495),
          item("The Club Royale Sandwich", 525),
          item("Tuscan Melt Sandwich", 495),
          item("Pesto Italiano Sandwich", 525),
          item("Bayou Sandwich", 550),
        ],
      },
      {
        title: "Burgers",
        items: [
          item("Garden Riot", 550, "Veg burger"),
          item("Midnight Rebel", 495, "Black bean burger"),
          item("Makhani Boss", 575, "Butter chicken burger"),
          item("FlameBird", 575, "Grilled chicken burger"),
          item("Crunch Syndicate", 575, "Crispy chicken burger"),
          item("Ocean Drip", 550, "Fish burger"),
          item("Seoul Fire", 575, "Korean burger"),
        ],
      },
    ],
  },
  {
    id: "pizza-pasta",
    title: "Pizza & Pasta",
    intro: "When a coffee turns into lunch.",
    image: { src: "/images/pizza.jpg", alt: "Two pizzas with blistered crusts and fresh basil" },
    sections: [
      {
        title: "Pizza",
        items: [
          item("Truffle Mushroom Pizza", 625),
          item("Pesto Garden Pizza", 625),
          item("Roasted Veg & Feta Pizza", 625),
          item("BBQ Chicken Classic Pizza", 725),
          item("Pesto Chicken Pizza", 725),
          item("Garlic Butter Prawns Pizza", 750),
        ],
      },
      {
        title: "Pasta",
        items: [
          item("Mac & Cheese", 525),
          item("Penne Arrabbiata", 525),
          item("Pesto Genovese", 525),
          item("Marinara", 525),
          item("Fettuccine Alfredo", 525),
          item("Aglio e Olio", 495),
        ],
      },
    ],
  },
];
