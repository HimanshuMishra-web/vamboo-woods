export interface Category {
  _id: string;
  name: string;
  description: string;
  image?: string;
  count: number;
}

export const categories: Category[] = [
  {
    _id: "cat_1",
    name: "Wall Lamps",
    description: "Elegant wall-mounted lighting solutions",
    image: "https://image.made-in-china.com/365f3j00eLcoPGJBACzH/Tiffany-Style-Art-Decor-Handcrafted-Stained-Glass-Light-Luxury-Decorative-Table-Lamp-for-Living-Room.webp",
    count: 15
  },
  {
    _id: "cat_2",
    name: "Table Lamps",
    description: "Stylish table lamps for desks and side tables",
    image: "https://image.made-in-china.com/365f3j00eLcoPGJBACzH/Tiffany-Style-Art-Decor-Handcrafted-Stained-Glass-Light-Luxury-Decorative-Table-Lamp-for-Living-Room.webp",
    count: 20
  },
  {
    _id: "cat_3",
    name: "Ceiling Lamps",
    description: "Beautiful ceiling fixtures and chandeliers",
    image: "https://image.made-in-china.com/365f3j00eLcoPGJBACzH/Tiffany-Style-Art-Decor-Handcrafted-Stained-Glass-Light-Luxury-Decorative-Table-Lamp-for-Living-Room.webp",
    count: 12
  },
  {
    _id: "cat_4",
    name: "Pendant Lamps",
    description: "Hanging pendant lights for modern interiors",
    image: "https://image.made-in-china.com/365f3j00eLcoPGJBACzH/Tiffany-Style-Art-Decor-Handcrafted-Stained-Glass-Light-Luxury-Decorative-Table-Lamp-for-Living-Room.webp",
    count: 18
  },
  {
    _id: "cat_5",
    name: "Floor Lamps",
    description: "Tall floor-standing lamps for ambient lighting",
    image: "https://image.made-in-china.com/365f3j00eLcoPGJBACzH/Tiffany-Style-Art-Decor-Handcrafted-Stained-Glass-Light-Luxury-Decorative-Table-Lamp-for-Living-Room.webp",
    count: 10
  },
  {
    _id: "cat_6",
    name: "Desk Lamps",
    description: "Functional desk lamps for workspaces",
    image: "https://image.made-in-china.com/365f3j00eLcoPGJBACzH/Tiffany-Style-Art-Decor-Handcrafted-Stained-Glass-Light-Luxury-Decorative-Table-Lamp-for-Living-Room.webp",
    count: 8
  }
];
