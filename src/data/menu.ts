/**
 * Café menu.
 *
 * SOURCE: "beverages menu 001.png" and "food menu 001.png" in the project root.
 * Prices are in rupees. Obvious typing slips in the images are corrected here.
 *
 * To edit: change a line below. A price is one number, or [Regular, Medium] in
 * sections with `columns`. Two prices without columns show as "₹199 / ₹249".
 * Leave the price out and the page shows "Ask us".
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

const SIZES: [string, string] = ["Regular", "Medium"];

const item = (name: string, price?: Price, description?: string): MenuItem => ({
  name,
  price,
  description,
});

export const menu: MenuChapter[] = [
  {
    id: "coffee",
    title: "Hot Brews",
    intro: "Short and black, long and milky, or gently spiced.",
    image: { src: "/images/espresso.jpg", alt: "Two glasses filling with espresso" },
    sections: [
      {
        title: "Hot brews",
        columns: SIZES,
        items: [
          item("Espresso (Single Shot)", [119, 149], "A bold, concentrated shot of freshly extracted coffee with a rich aroma and smooth crema."),
          item("Doppio", [149, 149], "A double shot of espresso delivering a stronger, fuller-bodied coffee experience."),
          item("Americano", [209, 249], "Rich espresso topped with hot water for a clean, smooth and balanced black coffee."),
          item("Cappuccino", [219, 269], "A classic espresso coffee topped with steamed milk and a thick, velvety layer of milk foam."),
          item("Latte", [219, 269], "Smooth espresso blended with steamed milk and finished with a light layer of foam."),
          item("Flat White", [229, 279], "A double espresso-style coffee balanced with silky microfoam for a rich, smooth finish."),
          item("Mocha", [239, 289], "A delicious blend of espresso, chocolate and steamed milk for a rich, sweet coffee treat."),
          item("Hot Chocolate", [239, 289], "A comforting cup of rich chocolate blended with hot milk for a creamy, indulgent drink."),
          item("Spiced Cappuccino", [239, 289], "Classic cappuccino infused with warm aromatic spices for a fragrant and comforting twist."),
          item("Hazelnut Latte", [249, 299], "Smooth espresso and steamed milk flavoured with sweet, nutty hazelnut."),
          item("Caramel Latte", [249, 299], "Espresso and steamed milk combined with buttery caramel for a mellow sweetness."),
          item("Vanilla Latte", [249, 299], "Smooth espresso latte lightly sweetened with fragrant vanilla."),
          item("Irish Latte", [249, 299], "A creamy espresso latte with a rich Irish-style flavour and a smooth, sweet finish."),
          item("Caramel Macchiato", [259, 309], "Espresso layered with milk and vanilla, finished with a drizzle of rich caramel."),
          item("Cortado", [219, 249], "A balanced combination of espresso and warm milk that softens the coffee's intensity."),
          item("Matcha Latte", [269, 319], "Finely whisked matcha green tea blended with milk for a creamy, earthy and refreshing cup."),
        ],
      },
    ],
  },
  {
    id: "iced-coffee",
    title: "Iced & Cold Brews",
    intro: "Poured over ice, or brewed without hurry.",
    image: { src: "/images/iced-coffee.jpg", alt: "Iced coffee with milk swirling through the glass" },
    sections: [
      {
        title: "Iced brews",
        columns: SIZES,
        items: [
          item("Iced Americano", [209, 249], "Espresso poured over chilled water and ice for a crisp, refreshing black coffee."),
          item("Iced Café Latte", [219, 269], "Espresso blended with chilled milk and ice for a smooth and refreshing classic."),
          item("Iced Vanilla Latte", [249, 299], "Chilled espresso and milk sweetened with vanilla for a creamy, aromatic coffee."),
          item("Iced Hazelnut Latte", [249, 299], "A refreshing iced latte with espresso, chilled milk and nutty hazelnut flavour."),
          item("Iced Caramel Latte", [249, 299], "Espresso and cold milk over ice, finished with sweet caramel flavour."),
          item("Iced Irish Latte", [249, 299], "A chilled espresso latte with a smooth Irish-style flavour and creamy finish."),
          item("Iced Mocha", [239, 289], "Espresso, chocolate and chilled milk shaken or stirred over ice for a cool chocolate-coffee treat."),
          item("Vietnamese Cold Coffee", [239, 289], "Strong coffee combined with creamy sweet milk and ice for a bold, indulgent drink."),
          item("Iced Coconut Latte", [239, 289], "Espresso and chilled milk paired with coconut flavour for a smooth tropical twist."),
        ],
      },
      {
        title: "Cold brew",
        columns: SIZES,
        items: [
          item("Cold Brew", [219, 249], "Coffee slowly steeped in cold water to create a naturally smooth, mellow and refreshing brew."),
          item("Cold Brew Ginger Ale", [219, 299], "Smooth cold brew topped with fizzy ginger ale for a lively, refreshing coffee cooler."),
          item("Tonic Water Cold Brew", [249, 299], "Cold brew coffee paired with sparkling tonic for a crisp, bittersweet and bubbly drink."),
          item("Vanilla Cream Cold Brew", [249, 299], "Smooth cold brew finished with sweet vanilla cream for a mellow, creamy coffee."),
          item("Pour Over Coffee", [279, 319], "Freshly brewed coffee made by hand-pouring hot water over ground beans for a clean, aromatic cup."),
          item("French Press", [279, 319], "Full-bodied coffee steeped and pressed to bring out its rich aroma and natural oils."),
          item("Orange Cold Brew", [249, 299], "Smooth cold brew combined with bright orange notes for a refreshing citrus-coffee pairing."),
        ],
      },
    ],
  },
  {
    id: "frappes-shakes",
    title: "Frappes & Milkshakes",
    intro: "Blended, thick and a little indulgent.",
    image: { src: "/images/shake.jpg", alt: "Chocolate shake topped with cream and shavings" },
    sections: [
      {
        title: "Frappes",
        columns: SIZES,
        items: [
          item("Coffee Frappe", [239, 289], "A chilled, blended coffee drink with a creamy texture and refreshing coffee flavour."),
          item("Hazelnut Frappe", [259, 309], "A creamy blended coffee frappe with rich espresso notes and nutty hazelnut flavour."),
          item("Caramel Frappe", [259, 309], "A smooth, icy coffee blend with sweet buttery caramel flavour."),
          item("Vanilla Frappe", [259, 309], "A creamy blended iced drink with a gentle, fragrant vanilla flavour."),
          item("Irish Frappe", [259, 309], "A chilled blended coffee with a rich Irish-style flavour and creamy finish."),
          item("Mocha Frappe", [269, 319], "Coffee and chocolate blended with ice into a rich, creamy frappe."),
          item("Tiramisu Frappe", [259, 309], "A dessert-inspired coffee frappe with creamy, sweet tiramisu-style flavour."),
          item("Java Chip Frappe", [279, 319], "A thick blended coffee and chocolate drink with crunchy chocolate chips in every sip."),
        ],
      },
      {
        title: "Milkshakes",
        columns: SIZES,
        items: [
          item("Biscoff Cookie Milkshake", [279, 319], "A thick, creamy milkshake blended with Biscoff cookie spread for a caramelised biscuit flavour."),
          item("Salted Caramel Shake", [279, 319], "A rich and creamy milkshake combining sweet caramel with a hint of salt."),
          item("Mixed Berry Shake", [279, 319], "A refreshing, creamy shake blended with the fruity taste of mixed berries."),
          item("Cookies & Cream Shake", [279, 319], "A smooth milkshake blended with chocolate sandwich cookies for a classic cookies and cream treat."),
        ],
      },
    ],
  },
  {
    id: "matcha-tea",
    title: "Matcha, Teas & Fizz",
    intro: "For the days that ask for something gentler.",
    image: { src: "/images/matcha.jpg", alt: "Iced matcha layered over milk in a glass" },
    sections: [
      {
        title: "Matcha",
        columns: SIZES,
        items: [
          item("Espresso Matcha Fusion", [289, 319], "A layered fusion of earthy matcha and bold espresso for a distinctive coffee and tea combination."),
          item("Matcha Cold Foam Latte", [249, 289], "Chilled matcha latte topped with a light, creamy cold foam for a smooth finish."),
          item("Ube Latte", [219, 249], "A creamy milk latte featuring the sweet, mellow and distinctive flavour of purple yam."),
        ],
      },
      {
        title: "Iced teas and coolers",
        columns: SIZES,
        items: [
          item("Yuzu Iced Tea", [189, 209], "A refreshing iced tea brightened with the fragrant citrus flavour of yuzu."),
          item("Rose Petal Iced Tea", [189, 209], "Chilled tea infused with delicate rose notes for a floral and refreshing sip."),
          item("Mint Mojito", [189, 209], "A refreshing mint and citrus cooler served chilled with ice for a zesty finish."),
          item("Peach Barrel Iced Tea", [189, 209], "A chilled tea with juicy peach flavour and a smooth, refreshing finish."),
        ],
      },
      {
        title: "Signature fizz and teas",
        columns: SIZES,
        items: [
          item("Cranberry 2.0", [189, 209], "A tangy cranberry-based cooler with a bright fruity flavour and refreshing finish."),
          item("Lychee Espresso Fizz", [189, 209], "A sparkling fusion of espresso and fragrant lychee for a bold, fruity coffee fizz."),
          item("Blue Tea", [179, 199], "A delicate herbal infusion with a naturally mellow taste and vibrant blue colour."),
          item("Green Honey Tea", [189, 209], "Light green tea gently sweetened with honey for a soothing, refreshing drink."),
          item("Hibiscus Tea", [179, 209], "A vibrant herbal tea with a naturally tart, fruity flavour and refreshing finish."),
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
          item("Bruschetta", 395, "Toasted bread topped with fresh, flavourful ingredients for a light and satisfying bite."),
          item("Garlic Tide Prawns", 450, "Juicy prawns tossed in aromatic garlic butter for a rich, ocean-fresh bite."),
          item("Golden State Crunch", 450, "A golden, crispy starter served with a delicious dip for the perfect crunch."),
          item("Cheesy Affair", 350, "A rich, cheesy indulgence with a golden finish and irresistible flavour."),
          item("Baja Crunch Tacos", 450, "Crispy tacos loaded with a flavourful filling and fresh, zesty toppings."),
          item("Classic Golden Sticks", 250, "Golden-fried, crunchy sticks served hot with a delicious dipping sauce."),
          item("Garlic Crush", 450, "A savoury garlic-forward favourite packed with bold, comforting flavour."),
          item("Inferno Fries", 300, "Crispy fries tossed in a fiery seasoning for a spicy, flavour-packed kick."),
          item("Ocean Pops", 450, "Bite-sized seafood pops, crisp on the outside and tender inside."),
          item("Calamari Tempest", 450, "Tender calamari coated in a light, crispy crumb for a delicious seafood starter."),
          item("Truffle Royale", 350, "Golden fries finished with luxurious truffle flavour for an indulgent treat."),
          item("Pacific Zest", 450, "A refreshing, zesty seafood-inspired starter with bright, vibrant flavours."),
          item("Peri Peri Chicken", 350, "Tender chicken tossed in spicy peri peri seasoning with a smoky, tangy twist."),
        ],
      },
      {
        title: "Salads",
        items: [
          item("Classic Caesar", 450, "Crisp greens tossed in creamy Caesar dressing, finished with classic savoury toppings."),
          item("Greek", 495, "A refreshing mix of crisp vegetables, olives and feta with a bright Mediterranean dressing."),
          item("Caprese", 495, "Fresh tomato and mozzarella layered with fragrant basil for a simple Italian classic."),
          item("Cobb", 495, "A hearty salad of fresh greens and classic Cobb-style toppings in every bite."),
          item("Chef's Special", 520, "A signature seasonal salad, thoughtfully prepared with the chef's choice of ingredients."),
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
          // TODO(Cafelon): the menu image describes this wrap as a fish patty in a bun, the Ocean Drip Burger's text.
          item("Caesar Royale Wrap", 495),
          item("Mediterranean Soul Wrap", 495, "A wholesome wrap packed with falafel, fresh vegetables and Mediterranean-inspired flavours."),
          item("Paneer Affair Wrap", 495, "Soft paneer and fresh, flavourful fillings wrapped up for a satisfying bite."),
          item("Garden Symphony", 495, "A fresh and colourful vegetable sandwich layered with delicious garden flavours."),
          item("The Club Royale Sandwich", 525, "A hearty club-style sandwich stacked with satisfying layers and fresh ingredients."),
          item("Tuscan Melt Sandwich", 495, "A warm, toasted sandwich with a deliciously melted filling and Tuscan-inspired flavour."),
          item("Pesto Italiano Sandwich", 525, "A toasted Italian-style sandwich layered with aromatic pesto and flavourful fillings."),
          item("Bayou Sandwich", 550, "A bold, hearty sandwich inspired by the vibrant flavours of the Bayou."),
        ],
      },
      {
        title: "Burgers",
        items: [
          item("Garden Riot Burger", 550, "A juicy vegetable patty stacked with fresh toppings and house-style burger flavour."),
          item("Midnight Rebel Burger", 495, "A hearty black bean patty layered in a bun with fresh, flavourful toppings."),
          item("Makhani Boss Burger", 575, "A bold burger featuring butter chicken flavours in every rich, satisfying bite."),
          item("FlameBird Burger", 575, "A grilled chicken patty served in a soft bun with fresh toppings and smoky flavour."),
          item("Crunch Syndicate Burger", 575, "A crispy chicken patty stacked in a bun for a crunchy, flavour-packed burger."),
          item("Ocean Drip Burger", 550, "A tender fish patty tucked into a bun with fresh toppings and a delicious finish."),
          item("Seoul Fire Burger", 575, "A Korean-inspired burger bringing bold, sweet-heat flavours and a satisfying bite."),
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
          item("Truffle Mushroom Pizza", 625, "A delicious pizza topped with earthy mushrooms and rich truffle flavour."),
          item("Pesto Garden Pizza", 625, "A garden-fresh pizza layered with aromatic pesto and vibrant vegetable toppings."),
          item("Roasted Veg and Feta Pizza", 625, "Roasted vegetables and tangy feta come together on a deliciously baked pizza."),
          item("BBQ Chicken Classic Pizza", 725, "A classic pizza topped with savoury chicken and smoky barbecue flavour."),
          item("Pesto Chicken Pizza", 725, "A flavourful pizza combining tender chicken with aromatic basil pesto."),
          item("Garlic Butter Prawns Pizza", 750, "A savoury pizza topped with juicy prawns and rich garlic-butter flavour."),
        ],
      },
      {
        title: "Pasta",
        items: [
          item("Mac and Cheese Pasta", 525, "Comforting pasta coated in a creamy, cheesy sauce for the ultimate feel-good meal."),
          item("Penne Arrabbiata Pasta", 525, "Penne tossed in a lively tomato sauce with a bold chilli kick."),
          item("Pesto Genovese Pasta", 525, "Pasta tossed in fragrant Genovese pesto for a fresh and herb-rich Italian flavour."),
          item("Marinara Pasta", 525, "Pasta coated in a classic tomato-based marinara sauce with a savoury finish."),
          item("Fettuccine Alfredo Pasta", 525, "Silky fettuccine tossed in a rich, creamy Alfredo sauce."),
          item("Aglio e Olio Pasta", 495, "A simple Italian favourite tossed with garlic, olive oil and a gentle chilli warmth."),
        ],
      },
    ],
  },
  {
    id: "desserts",
    title: "Desserts",
    intro: "Something sweet to stay a little longer for.",
    image: { src: "/images/dessert.jpg", alt: "A slice of cheesecake topped with berries on a dark plate" },
    sections: [
      {
        title: "Desserts",
        items: [
          item("Walnut Brownie", 299, "Rich chocolate brownie topped with crunchy walnuts."),
          item("Chocolate Tiramisu", 349, "Creamy, chocolaty layers with a coffee twist."),
          item("Hazelnut Cake", 395, "Soft, rich cake with a nutty hazelnut flavour."),
          item("Gulab Jamun Cheesecake", 299, "Creamy cheesecake with a classic gulab jamun twist."),
          item("Matilda Cake", 299, "Rich, moist chocolate cake with silky ganache."),
          item("Biscoff", 349, "Creamy, crunchy delight with rich Biscoff flavour."),
          item("Blueberry Cheesecake", 349, "Creamy cheesecake with blueberry topping."),
          item("Tres Leches", 349, "Soft sponge soaked in sweet, creamy milk."),
          item("Red Velvet", 299, "Soft, velvety cake with creamy frosting."),
          item("Croissant", [199, 249], "Butter, chocolate or pistachio."),
        ],
      },
    ],
  },
];
