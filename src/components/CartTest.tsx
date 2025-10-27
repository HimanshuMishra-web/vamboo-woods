'use client';

import { useCart } from '@/contexts/CartContext';
import { products } from '@/data';

// This is a test component to verify cart functionality
// It can be temporarily added to any page for testing
export default function CartTest() {
  const { items, totalItems, totalAmount, addItem, removeItem, clearCart } = useCart();

  const handleAddTestProduct = () => {
    const testProduct = products[0]; // Blue Pottery Vase
    addItem({
      productId: testProduct._id,
      name: testProduct.name,
      price: testProduct.price,
      quantity: 1,
      image: testProduct.images[0],
    });
  };

  return (
    <div className="fixed bottom-4 right-4 bg-white p-4 rounded-lg shadow-lg border border-earth-200 z-50 max-w-sm">
      <h3 className="font-medium text-earth-900 mb-2">Cart Test</h3>
      <div className="text-sm text-earth-600 mb-3">
        Items: {totalItems} | Total: ₹{totalAmount.toLocaleString()}
      </div>
      
      <div className="space-y-2">
        <button
          onClick={handleAddTestProduct}
          className="w-full bg-earth-900 text-white px-3 py-2 rounded text-sm"
        >
          Add Test Product
        </button>
        
        {items.length > 0 && (
          <button
            onClick={clearCart}
            className="w-full bg-red-600 text-white px-3 py-2 rounded text-sm"
          >
            Clear Cart
          </button>
        )}
      </div>
      
      {items.length > 0 && (
        <div className="mt-3 pt-3 border-t border-earth-200">
          <div className="text-xs text-earth-500 mb-2">Cart Items:</div>
          {items.map((item) => (
            <div key={item.productId} className="flex justify-between items-center text-xs">
              <span className="truncate">{item.name}</span>
              <span>₹{item.price.toLocaleString()}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
