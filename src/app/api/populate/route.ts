import { NextResponse } from 'next/server';
import { populateSampleData } from '@/lib/populateData';

export async function POST() {
  try {
    const products = await populateSampleData();
    
    return NextResponse.json({
      success: true,
      message: `Successfully populated ${products.length} sample products`,
      products: products.length,
    });
  } catch (error) {
    console.error('Error populating data:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to populate sample data' },
      { status: 500 }
    );
  }
}
