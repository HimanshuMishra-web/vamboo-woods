export interface Product {
  _id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  images: string[];
  categories: string[];
  inStock: boolean;
  stock?: number;
  weight?: string;
  dimensions?: string;
  materials?: string[];
  colors?: string[];
  tags?: string[];
  featured: boolean;
  createdAt: string;
  artisan?: {
    name: string;
    location: string;
    experience: string;
  };
}

// Import placeholder image function
const getProductImages = (productName: string, count: number = 3) => {
  const imageUrl = "https://image.made-in-china.com/365f3j00eLcoPGJBACzH/Tiffany-Style-Art-Decor-Handcrafted-Stained-Glass-Light-Luxury-Decorative-Table-Lamp-for-Living-Room.webp";
  const images = [];
  for (let i = 0; i < count; i++) {
    images.push(imageUrl);
  }
  return images;
};

export const products: Product[] = [
  {
    _id: "prod_1",
    name: "Crystal Wall Sconce - Modern Elegance",
    description: "Exquisite crystal wall sconce featuring intricate crystal droplets that create mesmerizing light patterns. This luxury piece combines modern design with timeless elegance, perfect for accent lighting in living rooms or hallways.",
    price: 45000,
    originalPrice: 55000,
    images: getProductImages("Crystal Wall Sconce Modern Elegance"),
    categories: ["Wall Lamps"],
    inStock: true,
    stock: 8,
    weight: "2.5 kg",
    dimensions: "30cm x 15cm x 20cm",
    materials: ["Crystal", "Brass", "LED"],
    colors: ["Clear", "Gold", "Silver"],
    tags: ["crystal", "wall sconce", "modern", "elegant", "luxury"],
    featured: true,
    createdAt: "2024-01-15T10:30:00Z",
    artisan: {
      name: "Rajesh Kumar",
      location: "Jaipur, Rajasthan",
      experience: "25+ years"
    }
  },
  {
    _id: "prod_2",
    name: "Marble Table Lamp - Italian Design",
    description: "Luxurious marble table lamp with Italian craftsmanship. The Carrara marble base provides a sophisticated foundation for the hand-blown glass shade, creating warm ambient lighting perfect for bedside tables or reading nooks.",
    price: 65000,
    originalPrice: 80000,
    images: getProductImages("Marble Table Lamp Italian Design"),
    categories: ["Table Lamps"],
    inStock: true,
    stock: 5,
    weight: "8 kg",
    dimensions: "35cm x 35cm x 60cm",
    materials: ["Carrara Marble", "Hand-blown Glass", "Brass"],
    colors: ["White", "Gold", "Clear"],
    tags: ["marble", "table lamp", "italian", "luxury", "bedside"],
    featured: true,
    createdAt: "2024-01-20T14:15:00Z",
    artisan: {
      name: "Marco Rossi",
      location: "Florence, Italy",
      experience: "30+ years"
    }
  },
  {
    _id: "prod_3",
    name: "Crystal Chandelier - Grand Ballroom",
    description: "Magnificent crystal chandelier featuring thousands of hand-cut crystals that create a dazzling display of light. This statement piece is perfect for grand dining rooms or ballrooms, bringing luxury and sophistication to any space.",
    price: 250000,
    images: getProductImages("Crystal Chandelier Grand Ballroom"),
    categories: ["Ceiling Lamps"],
    inStock: true,
    stock: 2,
    weight: "45 kg",
    dimensions: "120cm diameter x 80cm height",
    materials: ["Crystal", "Brass", "Gold plating"],
    colors: ["Clear", "Gold"],
    tags: ["chandelier", "crystal", "grand", "ballroom", "luxury"],
    featured: true,
    createdAt: "2024-01-25T09:45:00Z",
    artisan: {
      name: "Elena Petrov",
      location: "Prague, Czech Republic",
      experience: "35+ years"
    }
  },
  {
    _id: "prod_4",
    name: "Modern Pendant Lamp - Geometric",
    description: "Contemporary geometric pendant lamp made from brushed nickel and frosted glass. The clean lines and modern silhouette make it perfect for minimalist interiors, providing focused task lighting over dining tables or kitchen islands.",
    price: 28000,
    originalPrice: 35000,
    images: getProductImages("Modern Pendant Lamp Geometric"),
    categories: ["Pendant Lamps"],
    inStock: true,
    stock: 12,
    weight: "4 kg",
    dimensions: "40cm x 40cm x 25cm",
    materials: ["Brushed Nickel", "Frosted Glass", "LED"],
    colors: ["Silver", "White"],
    tags: ["pendant", "modern", "geometric", "minimalist", "kitchen"],
    featured: false,
    createdAt: "2024-02-01T16:20:00Z",
    artisan: {
      name: "Hans Mueller",
      location: "Berlin, Germany",
      experience: "20+ years"
    }
  },
  {
    _id: "prod_5",
    name: "Arc Floor Lamp - Scandinavian Style",
    description: "Elegant arc floor lamp with Scandinavian design principles. The adjustable arm allows for perfect positioning of light, while the oak wood base and white shade create a warm, inviting atmosphere in living spaces.",
    price: 42000,
    images: getProductImages("Arc Floor Lamp Scandinavian Style"),
    categories: ["Floor Lamps"],
    inStock: true,
    stock: 7,
    weight: "12 kg",
    dimensions: "180cm x 50cm x 200cm",
    materials: ["Oak Wood", "Steel", "Fabric"],
    colors: ["Natural Oak", "White", "Black"],
    tags: ["floor lamp", "arc", "scandinavian", "adjustable", "oak"],
    featured: true,
    createdAt: "2024-02-05T11:30:00Z",
    artisan: {
      name: "Erik Larsen",
      location: "Copenhagen, Denmark",
      experience: "25+ years"
    }
  },
  {
    _id: "prod_6",
    name: "Executive Desk Lamp - Brass & Leather",
    description: "Premium executive desk lamp combining polished brass construction with genuine leather accents. The adjustable arm and dimmable LED light make it perfect for home offices or executive desks, providing focused task lighting.",
    price: 35000,
    originalPrice: 45000,
    images: getProductImages("Executive Desk Lamp Brass Leather"),
    categories: ["Desk Lamps", "Table Lamps"],
    inStock: true,
    stock: 10,
    weight: "6 kg",
    dimensions: "50cm x 20cm x 45cm",
    materials: ["Polished Brass", "Genuine Leather", "LED"],
    colors: ["Gold", "Brown", "Black"],
    tags: ["desk lamp", "executive", "brass", "leather", "office"],
    featured: true,
    createdAt: "2024-02-10T13:45:00Z",
    artisan: {
      name: "William Chen",
      location: "London, UK",
      experience: "28+ years"
    }
  },
  {
    _id: "prod_7",
    name: "Rustic Wall Lantern - Wrought Iron",
    description: "Hand-forged wrought iron wall lantern with rustic patina finish. The seeded glass panels diffuse light beautifully, creating a warm, inviting glow perfect for porch lighting or accent walls in rustic or farmhouse interiors.",
    price: 18000,
    images: getProductImages("Rustic Wall Lantern Wrought Iron"),
    categories: ["Wall Lamps"],
    inStock: true,
    stock: 15,
    weight: "3.5 kg",
    dimensions: "25cm x 15cm x 35cm",
    materials: ["Wrought Iron", "Seeded Glass", "Antique Brass"],
    colors: ["Black", "Antique Brass"],
    tags: ["wall lantern", "rustic", "wrought iron", "farmhouse", "outdoor"],
    featured: false,
    createdAt: "2024-02-15T08:20:00Z",
    artisan: {
      name: "Pierre Dubois",
      location: "Provence, France",
      experience: "32+ years"
    }
  },
  {
    _id: "prod_8",
    name: "Ceramic Table Lamp - Art Deco",
    description: "Art Deco inspired ceramic table lamp with hand-painted gold accents. The geometric base and pleated silk shade create a sophisticated look that's perfect for dressing tables or console tables in elegant interiors.",
    price: 32000,
    images: getProductImages("Ceramic Table Lamp Art Deco"),
    categories: ["Table Lamps"],
    inStock: true,
    stock: 6,
    weight: "5 kg",
    dimensions: "25cm x 25cm x 50cm",
    materials: ["Ceramic", "Gold Leaf", "Silk"],
    colors: ["White", "Gold", "Cream"],
    tags: ["ceramic", "table lamp", "art deco", "gold", "elegant"],
    featured: false,
    createdAt: "2024-02-20T15:10:00Z",
    artisan: {
      name: "Maria Gonzalez",
      location: "Barcelona, Spain",
      experience: "22+ years"
    }
  },
  {
    _id: "prod_9",
    name: "Industrial Pendant Light - Edison Bulbs",
    description: "Industrial style pendant light featuring exposed Edison bulbs and metal cage design. The raw, unfinished aesthetic brings character to loft spaces, kitchens, or dining areas with its warm, ambient lighting.",
    price: 15000,
    originalPrice: 20000,
    images: getProductImages("Industrial Pendant Light Edison Bulbs"),
    categories: ["Pendant Lamps"],
    inStock: true,
    stock: 20,
    weight: "2 kg",
    dimensions: "30cm x 30cm x 40cm",
    materials: ["Metal", "Edison Bulbs", "Industrial Chain"],
    colors: ["Black", "Copper", "Silver"],
    tags: ["industrial", "pendant", "edison", "loft", "kitchen"],
    featured: false,
    createdAt: "2024-02-25T12:00:00Z",
    artisan: {
      name: "Tom Jenkins",
      location: "Brooklyn, USA",
      experience: "15+ years"
    }
  },
  {
    _id: "prod_10",
    name: "Tripod Floor Lamp - Mid-Century Modern",
    description: "Mid-century modern tripod floor lamp with walnut wood legs and white parchment shade. The clean lines and natural materials create a timeless piece that complements modern or retro interiors beautifully.",
    price: 38000,
    images: getProductImages("Tripod Floor Lamp Mid Century Modern"),
    categories: ["Floor Lamps"],
    inStock: true,
    stock: 8,
    weight: "10 kg",
    dimensions: "45cm x 45cm x 170cm",
    materials: ["Walnut Wood", "Parchment", "Brass"],
    colors: ["Walnut", "White", "Brass"],
    tags: ["tripod", "floor lamp", "mid-century", "walnut", "retro"],
    featured: true,
    createdAt: "2024-03-01T10:15:00Z",
    artisan: {
      name: "Sarah Kim",
      location: "Los Angeles, USA",
      experience: "18+ years"
    }
  },
  {
    _id: "prod_11",
    name: "Crystal Wall Sconce - French Style",
    description: "French-inspired crystal wall sconce with cascading crystal drops and ornate brass detailing. The romantic, opulent design adds glamour to bedrooms, hallways, or powder rooms with its soft, diffused lighting.",
    price: 55000,
    images: getProductImages("Crystal Wall Sconce French Style"),
    categories: ["Wall Lamps"],
    inStock: true,
    stock: 4,
    weight: "3 kg",
    dimensions: "35cm x 18cm x 25cm",
    materials: ["Crystal", "Brass", "Gold plating"],
    colors: ["Clear", "Gold"],
    tags: ["crystal", "wall sconce", "french", "romantic", "glamour"],
    featured: true,
    createdAt: "2024-03-05T14:30:00Z",
    artisan: {
      name: "Sophie Laurent",
      location: "Paris, France",
      experience: "27+ years"
    }
  },
  {
    _id: "prod_12",
    name: "LED Desk Lamp - Architect Series",
    description: "Architect-designed LED desk lamp with adjustable brightness and color temperature. The minimalist aluminum construction and touch controls make it perfect for modern workspaces, providing glare-free task lighting.",
    price: 22000,
    images: getProductImages("LED Desk Lamp Architect Series"),
    categories: ["Desk Lamps"],
    inStock: true,
    stock: 25,
    weight: "1.5 kg",
    dimensions: "40cm x 15cm x 35cm",
    materials: ["Aluminum", "LED", "Touch Sensor"],
    colors: ["Silver", "Black", "White"],
    tags: ["led", "desk lamp", "architect", "minimalist", "workspace"],
    featured: false,
    createdAt: "2024-03-10T09:45:00Z",
    artisan: {
      name: "David Park",
      location: "Seoul, South Korea",
      experience: "12+ years"
    }
  }
];
