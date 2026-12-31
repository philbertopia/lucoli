export type MenuCategory = "folded" | "pies" | "vegan" | "sides";

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  price: string;
  description: string;
  dietary?: ("Vegan" | "Vegetarian" | "Signature")[];
  featured?: boolean;
  image?: string;
  imageAlt?: string;
}

export const MENU_CATEGORIES: { id: MenuCategory | "all"; label: string }[] = [
  { id: "all", label: "All Items" },
  { id: "folded", label: "Signature Folded Lucolis" },
  { id: "pies", label: '18" & Personal Pies' },
  { id: "vegan", label: "Vegan (Tahini)" },
  { id: "sides", label: "Sides & Soups" },
];

export const PIZZA_TOPPINGS = {
  specialty: {
    label: "Meats, Roasted Veg & Artisanal Cheeses",
    items: [
      "Sausage",
      "Pepperoni",
      "Prosciutto",
      "Roasted Chicken",
      "Goat Cheese",
      "Artichokes",
      "Sun-Dried Tomatoes",
      "Eggplant",
      "Fresh Ricotta",
      "Extra House Mozzarella",
    ],
  },
  garden: {
    label: "Garden, Olives & Finishing Herbs",
    items: [
      "Peppers",
      "Mushrooms",
      "Broccoli",
      "Onions",
      "Garlic",
      "Spinach",
      "Jalapeños",
      "Black or Green Olives",
      "Asiago & Parmigiano",
      "Feta",
      "Capers",
      "Fresh Pesto",
    ],
  },
} as const;

export const MENU_ITEMS: MenuItem[] = [
  // Signature Folded Lucolis (Meat & Specialty)
  {
    id: "peppino",
    name: "Peppino",
    category: "folded",
    price: "$20.00",
    description:
      "Signature folded thin-crust personal pie stuffed with pepperoni, sausage, peppers, fresh ricotta, and slow-roasted tomato sauce.",
    dietary: ["Signature"],
    featured: true,
    image: "/images/lucoli-pepperoni-brick-oven-pizza.jpg",
    imageAlt: "Wood-fired pepperoni and mozzarella pie at Lucoli Red Hook",
  },
  {
    id: "zulcoli",
    name: "Zulcoli",
    category: "folded",
    price: "$20.00",
    description:
      "Folded brick-oven personal pie filled with savory sausage, peppers, daily hand-pressed mozzarella, and tomato sauce.",
    dietary: ["Signature"],
    featured: true,
    image: "/images/lucoli-sausage-herb-brick-oven-pie.jpg",
    imageAlt: "Wood-fired sausage and herb pie baked at Lucoli in Red Hook",
  },
  {
    id: "luganega",
    name: "Luganega",
    category: "folded",
    price: "$20.00",
    description:
      "Savory folded personal pie filled with Italian sausage, fresh spinach, and creamy ricotta.",
    dietary: ["Signature"],
    image: "/images/lucoli-fresh-pesto.jpg",
    imageAlt: "Wood-fired sausage and fresh pesto pie in front of Lucoli's brick oven",
  },
  {
    id: "agniello",
    name: "Agniello",
    category: "folded",
    price: "$22.00",
    description:
      "House specialty folded pie with grass-fed lamb, sweet onions, Asiago & Parmigiano, fresh ricotta, and sun-dried tomatoes.",
    dietary: ["Signature"],
    image: "/images/lucoli-oval-braised-meat-pie.jpg",
    imageAlt: "Specialty wood-fired braised meat oval pie at Lucoli Red Hook",
  },

  // Signature Folded Lucolis (Vegetarian)
  {
    id: "capricciosa",
    name: "Capricciosa",
    category: "folded",
    price: "$20.00",
    description:
      "Folded personal pie layered with tender artichokes, sun-dried tomatoes, fresh ricotta, and slow-roasted tomato sauce.",
    dietary: ["Vegetarian", "Signature"],
    image: "/images/lucoli-artichoke-roasted-tomato-pie.jpg",
    imageAlt: "Artichoke, sun-dried tomato, and ricotta wood-fired pie at Lucoli",
  },
  {
    id: "puttanesca",
    name: "Puttanesca",
    category: "folded",
    price: "$20.00",
    description:
      "Bright Mediterranean folded pie with artichokes, black olives, briny capers, ricotta, and slow-roasted tomato sauce.",
    dietary: ["Vegetarian"],
    image: "/images/lucoli-vegan-olive-artichoke-tahini.jpg",
    imageAlt: "Mediterranean artichoke and black olive brick-oven pie at Lucoli",
  },
  {
    id: "caprina",
    name: "Caprina",
    category: "folded",
    price: "$20.00",
    description:
      "Folded personal pie with roasted eggplant, creamy goat cheese, capers, and slow-roasted tomato sauce.",
    dietary: ["Vegetarian"],
    image: "/images/lucoli-caramelized-onion-tomato-pie.jpg",
    imageAlt: "Roasted vegetable and tomato wood-fired pie at Lucoli Red Hook",
  },
  {
    id: "giuliermo",
    name: "Giuliermo",
    category: "folded",
    price: "$20.00",
    description:
      "Folded thin-crust pie with roasted mushrooms, sweet onions, creamy ricotta, and slow-roasted tomato sauce.",
    dietary: ["Vegetarian", "Signature"],
    image: "/images/lucoli-caramelized-onion-tomato-pie.jpg",
    imageAlt: "Caramelized onion and roasted tomato brick-oven pie at Lucoli",
  },
  {
    id: "melanzana",
    name: "Melanzana",
    category: "folded",
    price: "$20.00",
    description:
      "Folded personal pizza layered with tender eggplant, briny green olives, ricotta, and tomato sauce.",
    dietary: ["Vegetarian", "Signature"],
    image: "/images/lucoli-artichoke-roasted-tomato-pie.jpg",
    imageAlt: "Eggplant, olive, and ricotta wood-fired pie at Lucoli",
  },
  {
    id: "spinaci",
    name: "Spinaci",
    category: "folded",
    price: "$20.00",
    description:
      "Wood-fired folded pie with fresh spinach, red onions, and creamy ricotta.",
    dietary: ["Vegetarian"],
    image: "/images/lucoli-artisan-herb-ricotta-pie.jpg",
    imageAlt: "Herb, ricotta, and slow-roasted tomato wood-fired pie at Lucoli",
  },

  // 18" & Personal Pies
  {
    id: "personal-margherita",
    name: "Personal Margherita Pizza",
    category: "pies",
    price: "$16.00",
    description:
      "Ultra-thin brick-oven personal pie topped with slow-roasted tomato sauce, daily hand-pressed mozzarella, and extra-virgin olive oil.",
    dietary: ["Vegetarian"],
    featured: true,
    image: "/images/lucoli-margherita-wooden-peel-red-hook.jpg",
    imageAlt: "Margherita brick-oven pizza with fresh mozzarella on a wooden peel",
  },
  {
    id: "large-18-pizza",
    name: 'Large 18" Thin-Crust Pizza',
    category: "pies",
    price: "$24.00",
    description:
      "Classic 18-inch wood-fired pie baked crisp on our owner-built masonry deck with fresh mozzarella and EVOO. Custom toppings available.",
    dietary: ["Vegetarian"],
    image: "/images/lucoli-18-inch-wood-fired-pizza.jpg",
    imageAlt: 'Large 18-inch wood-fired pizza on a wooden peel at Lucoli',
  },
  {
    id: "formaggi",
    name: "Formaggi",
    category: "pies",
    price: "$20.00",
    description:
      "Four-cheese artisanal pie combining our daily fresh mozzarella, Parmigiano, Asiago, and Feta with slow-roasted tomato sauce.",
    dietary: ["Vegetarian"],
    image: "/images/lucoli-artisan-herb-ricotta-pie.jpg",
    imageAlt: "Four-cheese brick-oven pie with fresh mozzarella at Lucoli",
  },

  // Vegan (Tahini-Based)
  {
    id: "cavolo",
    name: "Cavolo (Vegan)",
    category: "vegan",
    price: "$20.00",
    description:
      "Vegan folded personal pizza with roasted red cabbage, artichokes, and rich Mediterranean tahini sauce.",
    dietary: ["Vegan", "Signature"],
    featured: true,
    image: "/images/lucoli-vegan-cavolo-tahini-pizza.jpg",
    imageAlt: "Vegan Cavolo pizza with red cabbage, artichokes, and tahini sauce",
  },
  {
    id: "verdura",
    name: "Verdura (Vegan)",
    category: "vegan",
    price: "$20.00",
    description:
      "Vegan folded personal pizza packed with charred broccoli, tender eggplant, and creamy tahini sauce.",
    dietary: ["Vegan"],
    image: "/images/lucoli-vegan-olive-artichoke-tahini.jpg",
    imageAlt: "Vegan tahini pizza with roasted vegetables and olives at Lucoli",
  },
  {
    id: "mulaniana",
    name: "Mulaniana (Vegan)",
    category: "vegan",
    price: "$20.00",
    description:
      "Vegan folded personal pizza combining eggplant, fresh spinach, slow-roasted tomato sauce, and tahini sauce.",
    dietary: ["Vegan"],
    image: "/images/lucoli-vegan-olive-artichoke-tahini.jpg",
    imageAlt: "Vegan Mulaniana wood-fired pizza with tahini and tomato sauce",
  },

  // Sides & Soups
  {
    id: "zata-bread",
    name: "Zata Bread",
    category: "sides",
    price: "$8.00",
    description:
      "Crisp brick-oven garlic flatbread finished with aromatic Mediterranean za'atar and extra-virgin olive oil.",
    dietary: ["Vegan"],
  },
  {
    id: "red-lentil-soup",
    name: "Wood-Fired Red Lentil Soup",
    category: "sides",
    price: "$7.00–$8.00",
    description:
      "Organic red lentils simmered over a wood fire with warm Middle Eastern spices.",
    dietary: ["Vegan"],
  },
  {
    id: "calzone",
    name: "Traditional Calzone",
    category: "sides",
    price: "$20.00",
    description:
      "Golden wood-fired calzone stuffed with daily fresh mozzarella, ricotta, and tomato sauce (includes your choice of 2 toppings).",
    dietary: ["Vegetarian"],
  },
  {
    id: "mixed-salad",
    name: "Mixed Greens Salad",
    category: "sides",
    price: "$8.00+",
    description:
      "Fresh seasonal greens dressed with extra-virgin olive oil and bright Mediterranean herbs.",
    dietary: ["Vegan"],
  },
];
