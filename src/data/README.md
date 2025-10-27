# Data Structure Documentation

This folder contains all the dummy data for the Vamboo Woods website.

## Files

### `categories.ts`
Contains category data with the following structure:
- `_id`: Unique identifier
- `name`: Category name
- `description`: Category description
- `image`: Optional image URL
- `count`: Number of products in this category

### `products.ts`
Contains product data with the following structure:
- `_id`: Unique identifier
- `name`: Product name
- `description`: Detailed product description
- `price`: Current price
- `originalPrice`: Optional original price (for sale items)
- `images`: Array of image URLs (using Unsplash placeholders)
- `categories`: Array of category names
- `inStock`: Boolean indicating availability
- `stock`: Optional stock count
- `weight`: Product weight
- `dimensions`: Product dimensions
- `materials`: Array of materials used
- `colors`: Array of available colors
- `tags`: Array of search tags
- `featured`: Boolean for featured products
- `createdAt`: Creation timestamp
- `artisan`: Optional artisan information

### `index.ts`
Contains helper functions:
- `getProductsByCategory(categoryName)`: Filter products by category
- `getFeaturedProducts()`: Get all featured products
- `getProductById(id)`: Find product by ID
- `searchProducts(query)`: Search products by name, description, tags, or categories
- `sortProducts(products, sortBy, order)`: Sort products by name, price, or date
- `filterProductsByPrice(products, minPrice, maxPrice)`: Filter products by price range

## Usage

```typescript
import { products, categories, getFeaturedProducts } from '@/data';

// Get all products
const allProducts = products;

// Get featured products
const featuredProducts = getFeaturedProducts();

// Get products by category
const potteryProducts = getProductsByCategory('Pottery & Ceramics');

// Search products
const searchResults = searchProducts('blue pottery');
```

## Image Placeholders

All product images use Unsplash placeholders with the format:
`https://images.unsplash.com/400/400/?{productName}&auto=format&fit=crop&q=80`

In production, replace these with actual product images from your CDN or storage service.

## Cart Functionality

The cart functionality works with this dummy data by:
1. Using product IDs from the dummy data
2. Storing cart items with product information
3. Calculating totals based on product prices
4. Maintaining cart state across page navigation

## Adding New Products

To add new products:
1. Add the product object to the `products` array in `products.ts`
2. Use a unique `_id` (e.g., "prod_13")
3. Include all required fields
4. Use the `getProductImages()` function for placeholder images
5. Add appropriate categories, tags, and other metadata
