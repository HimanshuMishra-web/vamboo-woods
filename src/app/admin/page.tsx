'use client';

import { useState, useEffect } from 'react';
import { useSession, signOut } from 'next-auth/react';
import Link from 'next/link';
import { Package, MessageSquare, Plus, Eye, Edit, Trash2, LogOut, Image } from 'lucide-react';

interface Product {
  _id: string;
  name: string;
  price: number;
  images: string[];
  inStock: boolean;
  featured: boolean;
  createdAt: string;
}

interface Enquiry {
  _id: string;
  customerName: string;
  customerEmail: string;
  totalAmount: number;
  status: string;
  createdAt: string;
}

interface MediaItem {
  _id: string;
  url: string;
  publicId: string;
  createdAt: string;
  updatedAt: string;
}

const AdminPanel = () => {
  const { data: session, status } = useSession();
  const [activeTab, setActiveTab] = useState<'products' | 'enquiries' | 'categories' | 'media'>('products');
  const [products, setProducts] = useState<Product[]>([]);
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [categories, setCategories] = useState<Array<{ _id: string; name: string; count: number }>>([]);
  const [media, setMedia] = useState<MediaItem[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (status === 'loading') return;
    if (!session || !session.user || !('role' in session.user) || session.user.role !== 'admin') {
      // This should be handled by middleware, but just in case
      window.location.href = '/login';
    }
  }, [session, status]);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/products');
      const data = await response.json();
      setProducts(data.products || []);
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };
   
  const fetchEnquiries = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/enquiries');
      const data = await response.json();
      setEnquiries(data.enquiries || []);
    } catch (error) {
      console.error('Error fetching enquiries:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/categories');
      const data = await response.json();
      setCategories(data.categories || []);
    } catch (error) {
      console.error('Error fetching categories:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchMedia = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/media');
      const data = await response.json();
      setMedia(data.media || []);
    } catch (error) {
      console.error('Error fetching media:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleTabChange = (tab: 'products' | 'enquiries' | 'categories' | 'media') => {
    setActiveTab(tab);
    if (tab === 'products') {
      fetchProducts();
    } else if (tab === 'enquiries') {
      fetchEnquiries();
    } else if (tab === 'categories') {
      fetchCategories();
    } else {
      fetchMedia();
    }
  };

  const deleteProduct = async (productId: string) => {
    if (confirm('Are you sure you want to delete this product?')) {
      try {
        const response = await fetch(`/api/products/${productId}`, {
          method: 'DELETE',
        });
        if (response.ok) {
          fetchProducts();
        }
      } catch (error) {
        console.error('Error deleting product:', error);
      }
    }
  };

  const updateEnquiryStatus = async (enquiryId: string, status: string) => {
    try {
      const response = await fetch(`/api/enquiries/${enquiryId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status }),
      });
      if (response.ok) {
        fetchEnquiries();
      }
    } catch (error) {
      console.error('Error updating enquiry status:', error);
    }
  };

  const deleteMedia = async (mediaId: string) => {
    if (confirm('Are you sure you want to delete this media?')) {
      try {
        const response = await fetch(`/api/media/${mediaId}`, {
          method: 'DELETE',
        });
        if (response.ok) {
          fetchMedia();
        }
      } catch (error) {
        console.error('Error deleting media:', error);
      }
    }
  };

  if (status === 'loading') {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Simple Header */}
      <div className="bg-background-700 shadow-sm border-b border-primary/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <h1 className="text-xl font-bold text-white">Admin Panel</h1>
            <button
              onClick={() => signOut({ callbackUrl: '/login' })}
              className="flex items-center space-x-2 bg-primary hover:bg-primary-600 text-background px-3 py-2 rounded-lg font-medium transition-colors duration-200"
            >
              <LogOut className="h-4 w-4" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        {/* Tabs */}
        <div className="bg-background-700 rounded-lg shadow-md mb-8">
          <div className="border-b border-primary/20">
            <nav className="flex space-x-8 px-6">
              <button
                onClick={() => handleTabChange('products')}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'products'
                    ? 'border-primary text-white'
                    : 'border-transparent text-white/60 hover:text-white hover:border-primary/50'
                }`}
              >
                <Package className="inline-block mr-2" size={18} />
                Products
              </button>
              <button
                onClick={() => handleTabChange('categories')}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'categories'
                    ? 'border-primary text-white'
                    : 'border-transparent text-white/60 hover:text-white hover:border-primary/50'
                }`}
              >
                Categories
              </button>
              <button
                onClick={() => handleTabChange('enquiries')}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'enquiries'
                    ? 'border-primary text-white'
                    : 'border-transparent text-white/60 hover:text-white hover:border-primary/50'
                }`}
              >
                <MessageSquare className="inline-block mr-2" size={18} />
                Enquiries
              </button>
              <button
                onClick={() => handleTabChange('media')}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'media'
                    ? 'border-primary text-white'
                    : 'border-transparent text-white/60 hover:text-white hover:border-primary/50'
                }`}
              >
                <Image className="inline-block mr-2" size={18} />
                Media
              </button>
            </nav>
          </div>

          <div className="p-6">
            {activeTab === 'categories' && (
              <div>

                {loading ? (
                  <div className="text-center py-8">
                    <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto"></div>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-primary/20">
                      <thead className="bg-background-600">
                        <tr>
                          <th className="px-6 py-3 text-left text-xs font-medium text-white/80 uppercase tracking-wider">
                            Category Name
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-white/80 uppercase tracking-wider">
                            Product Count
                          </th>
                        </tr>
                      </thead>
                      <tbody className="bg-background-700 divide-y divide-primary/20">
                        {categories.map((category) => (
                          <tr key={category.name}>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-white">
                              {category.name}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-white">
                              {category.count}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'products' && (
              <div>
                <div className="flex justify-end items-center mb-6">
                  <Link
                    href="/admin/products/new"
                    className="bg-primary hover:bg-primary-600 text-background px-4 py-2 rounded-lg font-medium transition-colors duration-200 flex items-center space-x-2"
                  >
                    <Plus size={18} />
                    <span>Add Product</span>
                  </Link>
                </div>

                {loading ? (
                  <div className="text-center py-8">
                    <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto"></div>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-primary/20">
                      <thead className="bg-background-600">
                        <tr>
                          <th className="px-6 py-3 text-left text-xs font-medium text-white/80 uppercase tracking-wider">
                            Product
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-white/80 uppercase tracking-wider">
                            Price
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-white/80 uppercase tracking-wider">
                            Status
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-white/80 uppercase tracking-wider">
                            Featured
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-white/80 uppercase tracking-wider">
                            Actions
                          </th>
                        </tr>
                      </thead>
                      <tbody className="bg-background-700 divide-y divide-primary/20">
                        {products.map((product) => (
                          <tr key={product._id}>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="flex items-center">
                                {product.images && product.images.length > 0 && (
                                  <img
                                    className="h-10 w-10 rounded-lg object-cover mr-3"
                                    src={product.images[0]}
                                    alt={product.name}
                                  />
                                )}
                                <div>
                                  <div className="text-sm font-medium text-white">
                                    {product.name}
                                  </div>
                                </div>
                              </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-white">
                              ₹{product.price.toLocaleString()}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <span
                                className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                                  product.inStock
                                    ? 'bg-green-100 text-green-800'
                                    : 'bg-red-100 text-red-800'
                                }`}
                              >
                                {product.inStock ? 'In Stock' : 'Out of Stock'}
                              </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <span
                                className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                                  product.featured
                                    ? 'bg-primary/20 text-primary'
                                    : 'bg-white/10 text-white/60'
                                }`}
                              >
                                {product.featured ? 'Yes' : 'No'}
                              </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                              <div className="flex space-x-2">
                                <Link
                                  href={`/products/${product._id}`}
                                  className="text-white/60 hover:text-white"
                                >
                                  <Eye size={16} />
                                </Link>
                                <Link
                                  href={`/admin/products/${product._id}/edit`}
                                  className="text-primary hover:text-primary-400"
                                >
                                  <Edit size={16} />
                                </Link>
                                <button
                                  onClick={() => deleteProduct(product._id)}
                                  className="text-red-400 hover:text-red-300"
                                >
                                  <Trash2 size={16} />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'enquiries' && (
              <div>

                {loading ? (
                  <div className="text-center py-8">
                    <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto"></div>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-primary/20">
                      <thead className="bg-background-600">
                        <tr>
                          <th className="px-6 py-3 text-left text-xs font-medium text-white/80 uppercase tracking-wider">
                            Customer
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-white/80 uppercase tracking-wider">
                            Email
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-white/80 uppercase tracking-wider">
                            Amount
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-white/80 uppercase tracking-wider">
                            Status
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-white/80 uppercase tracking-wider">
                            Date
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-white/80 uppercase tracking-wider">
                            Actions
                          </th>
                        </tr>
                      </thead>
                      <tbody className="bg-background-700 divide-y divide-primary/20">
                        {enquiries.map((enquiry) => (
                          <tr key={enquiry._id}>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-white">
                              {enquiry.customerName}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-white">
                              {enquiry.customerEmail}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-white">
                              ₹{enquiry.totalAmount.toLocaleString()}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <select
                                value={enquiry.status}
                                onChange={(e) => updateEnquiryStatus(enquiry._id, e.target.value)}
                                className="text-xs font-semibold rounded-full px-2 py-1 border-0 bg-white/10 text-white"
                              >
                                <option value="pending">Pending</option>
                                <option value="contacted">Contacted</option>
                                <option value="completed">Completed</option>
                                <option value="cancelled">Cancelled</option>
                              </select>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-white">
                              {new Date(enquiry.createdAt).toLocaleDateString()}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                              <Link
                                href={`/admin/enquiries/${enquiry._id}`}
                                className="text-white/60 hover:text-white"
                              >
                                <Eye size={16} />
                              </Link>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'media' && (
              <div>

                {loading ? (
                  <div className="text-center py-8">
                    <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto"></div>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
                    {media.map((item) => (
                      <div key={item._id} className="relative group">
                        <div className="aspect-square bg-background-600 rounded-lg overflow-hidden">
                          <img
                            src={item.url}
                            alt="Media"
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all duration-200 rounded-lg flex items-center justify-center">
                          <button
                            onClick={() => deleteMedia(item._id)}
                            className="opacity-0 group-hover:opacity-100 bg-red-600 hover:bg-red-700 text-white p-2 rounded-full transition-all duration-200"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                        <div className="mt-2 text-xs text-white/60">
                          {new Date(item.createdAt).toLocaleDateString()}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;
