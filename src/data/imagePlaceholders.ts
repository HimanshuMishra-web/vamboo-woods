// Placeholder image URLs for products
// In a real application, these would be actual image URLs from your CDN or storage

export const getPlaceholderImage = (productName: string, index: number = 1) => {
  // Use the provided image URL for all products
  return "https://image.made-in-china.com/365f3j00eLcoPGJBACzH/Tiffany-Style-Art-Decor-Handcrafted-Stained-Glass-Light-Luxury-Decorative-Table-Lamp-for-Living-Room.webp";
};

export const getProductImages = (productName: string, count: number = 3) => {
  const images = [];
  for (let i = 0; i < count; i++) {
    images.push(getPlaceholderImage(productName, i + 1));
  }
  return images;
};
