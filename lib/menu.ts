export const categories = [
  "All",
  "Sushi & Sashimi",
  "Small Plates",
  "Drinks",
  "Maki & Rolls",
  "Main Dishes",
] as const;

export type MenuItem = {
  name: string;
  price: number;
  category: number; // index into categories
  image: string;
};

// Menu carried over exactly from the original site. Sample prices are for demonstration only.
export const menu: MenuItem[] = [
  { name: "Miso Black Cod", price: 32, category: 5, image: "food0" },
  { name: "Wagyu Donburi", price: 36, category: 5, image: "food3" },
  { name: "Seasonal Sushi Selection", price: 28, category: 1, image: "food2" },
  { name: "Truffle Ramen", price: 24, category: 5, image: "food1" },
  { name: "Ginger Udon", price: 18, category: 5, image: "food4" },
  { name: "Pork Gyoza", price: 12, category: 2, image: "food5" },
  { name: "Salmon Maki", price: 16, category: 4, image: "food6" },
  { name: "Tuna Sashimi", price: 22, category: 1, image: "food7" },
  { name: "Salted Edamame", price: 8, category: 2, image: "food8" },
  { name: "Matcha & Yuzu Duo", price: 14, category: 3, image: "detail3" },
];
