import dbConnect from './mongodb';
import Product from '../models/Product';
import { sampleProducts } from './sampleData';

export async function populateSampleData() {
  try {
    await dbConnect();
    
    // Clear existing products
    await Product.deleteMany({});
    console.log('Cleared existing products');
    
    // Insert sample products
    const products = await Product.insertMany(sampleProducts);
    console.log(`Inserted ${products.length} sample products`);
    
    return products;
  } catch (error) {
    console.error('Error populating sample data:', error);
    throw error;
  }
}

// Run this script directly if needed
if (require.main === module) {
  populateSampleData()
    .then(() => {
      console.log('Sample data populated successfully');
      process.exit(0);
    })
    .catch((error) => {
      console.error('Failed to populate sample data:', error);
      process.exit(1);
    });
}
