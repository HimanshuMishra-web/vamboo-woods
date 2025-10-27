import dbConnect from '../mongodb';
import Product from '../../models/Product';
import User from '../../models/User';
import Media from '../../models/Media';
import Enquiry from '../../models/Enquiry';

export const migration_001_initial_schema = {
  name: '001_initial_schema',
  
  async up() {
    await dbConnect();
    
    // Ensure indexes are created
    console.log('Creating indexes for Product model...');
    await Product.createIndexes();
    
    console.log('Creating indexes for User model...');
    await User.createIndexes();
    
    console.log('Creating indexes for Media model...');
    await Media.createIndexes();
    
    console.log('Creating indexes for Enquiry model...');
    await Enquiry.createIndexes();
    
    console.log('Initial schema migration completed');
  },
  
  async down() {
    await dbConnect();
    
    // Note: We don't drop collections to preserve data
    // If you need to drop, uncomment below:
    // await Product.collection.drop();
    // await User.collection.drop();
    // await Media.collection.drop();
    // await Enquiry.collection.drop();
    
    console.log('Rollback: Schema indexes preserved (collections not dropped)');
  }
};

