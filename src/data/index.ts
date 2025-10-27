import { products } from './products';
import type { Product } from './products';

export { categories, type Category } from './categories';
export { products, type Product } from './products';

// Helper functions for data manipulation
export const getProductsByCategory = (categoryName: string) => {
  return products.filter(product => product.categories.includes(categoryName));
};

export const getFeaturedProducts = () => {
  return products.filter(product => product.featured);
};

export const getProductById = (id: string) => {
  return products.find(product => product._id === id);
};

export const searchProducts = (query: string) => {
  const lowercaseQuery = query.toLowerCase();
  return products.filter(product => 
    product.name.toLowerCase().includes(lowercaseQuery) ||
    product.description.toLowerCase().includes(lowercaseQuery) ||
    product.tags?.some(tag => tag.toLowerCase().includes(lowercaseQuery)) ||
    product.categories.some(category => category.toLowerCase().includes(lowercaseQuery))
  );
};

export const sortProducts = (products: Product[], sortBy: string, order: 'asc' | 'desc') => {
  const sorted = [...products];
  
  switch (sortBy) {
    case 'name':
      sorted.sort((a, b) => a.name.localeCompare(b.name));
      break;
    case 'price':
      sorted.sort((a, b) => a.price - b.price);
      break;
    case 'createdAt':
      sorted.sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
      break;
    default:
      break;
  }
  
  return order === 'desc' ? sorted.reverse() : sorted;
};

export const filterProductsByPrice = (products: Product[], minPrice: number, maxPrice: number) => {
  return products.filter((product: Product) =>
    product.price >= minPrice && product.price <= maxPrice
  );
};
