'use client';

import { useEffect, useMemo, useState, type ComponentType } from 'react';
import { useSession, signOut } from 'next-auth/react';
import Link from 'next/link';
import Image from 'next/image';
import {
  BarChart3,
  Boxes,
  ChevronLeft,
  ChevronRight,
  Eye,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquare,
  Package,
  Pencil,
  Plus,
  Star,
  Trash2,
  Users,
  X,
} from 'lucide-react';

type AdminSection = 'dashboard' | 'products' | 'categories' | 'customers' | 'enquiries' | 'testimonials';

interface Product {
  _id: string;
  name: string;
  price: number;
  images: string[];
  categories: string[];
  inStock: boolean;
  featured: boolean;
  stock?: number;
  createdAt: string;
}

interface EnquiryItem {
  name: string;
  quantity: number;
  price: number;
}

interface Enquiry {
  _id: string;
  customerName: string;
  customerEmail: string;
  totalAmount: number;
  status: 'pending' | 'contacted' | 'completed' | 'cancelled';
  createdAt: string;
  message?: string;
  items: EnquiryItem[];
}

interface Category {
  name: string;
  count: number;
}

interface Customer {
  email: string;
  name: string;
  orders: number;
  totalSpent: number;
  lastEnquiryAt: string;
  lastStatus: Enquiry['status'];
}

interface Testimonial {
  id: string;
  customerName: string;
  customerEmail: string;
  quote: string;
  rating: number;
  productLabel: string;
  createdAt: string;
}

const currency = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

const dateLabel = (date: string) => new Date(date).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });

const statusStyles: Record<Enquiry['status'], string> = {
  pending: 'bg-amber-500/20 text-amber-200 border border-amber-500/30',
  contacted: 'bg-blue-500/20 text-blue-200 border border-blue-500/30',
  completed: 'bg-emerald-500/20 text-emerald-200 border border-emerald-500/30',
  cancelled: 'bg-red-500/20 text-red-200 border border-red-500/30',
};

const navItems: Array<{ key: AdminSection; label: string; icon: ComponentType<{ size?: number; className?: string }> }> = [
  { key: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { key: 'products', label: 'Products', icon: Package },
  { key: 'categories', label: 'Categories', icon: Boxes },
  { key: 'customers', label: 'Customers', icon: Users },
  { key: 'enquiries', label: 'Enquiries', icon: MessageSquare },
  { key: 'testimonials', label: 'Testimonials', icon: Star },
];

export default function AdminPanel() {
  const { data: session, status } = useSession();
  const [activeSection, setActiveSection] = useState<AdminSection>('dashboard');
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [products, setProducts] = useState<Product[]>([]);
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);

  useEffect(() => {
    if (status === 'loading') {
      return;
    }
    if (!session || !session.user || !('role' in session.user) || session.user.role !== 'admin') {
      window.location.href = '/login';
      return;
    }
    void refreshData();
  }, [session, status]);

  const refreshData = async () => {
    setLoading(true);
    try {
      const [productsRes, enquiriesRes, categoriesRes] = await Promise.all([
        fetch('/api/products'),
        fetch('/api/enquiries?limit=200'),
        fetch('/api/categories'),
      ]);

      const [productsData, enquiriesData, categoriesData] = await Promise.all([
        productsRes.json(),
        enquiriesRes.json(),
        categoriesRes.json(),
      ]);

      setProducts(productsData.products || []);
      setEnquiries(enquiriesData.enquiries || []);
      setCategories(categoriesData.categories || []);
    } catch (error) {
      console.error('Error fetching admin data:', error);
    } finally {
      setLoading(false);
    }
  };

  const customers = useMemo<Customer[]>(() => {
    const map = new Map<string, Customer>();
    enquiries.forEach((enquiry) => {
      const current = map.get(enquiry.customerEmail);
      if (!current) {
        map.set(enquiry.customerEmail, {
          email: enquiry.customerEmail,
          name: enquiry.customerName,
          orders: 1,
          totalSpent: enquiry.totalAmount,
          lastEnquiryAt: enquiry.createdAt,
          lastStatus: enquiry.status,
        });
        return;
      }
      current.orders += 1;
      current.totalSpent += enquiry.totalAmount;
      if (new Date(enquiry.createdAt) > new Date(current.lastEnquiryAt)) {
        current.lastEnquiryAt = enquiry.createdAt;
        current.lastStatus = enquiry.status;
        current.name = enquiry.customerName || current.name;
      }
    });
    return Array.from(map.values()).sort((a, b) => b.totalSpent - a.totalSpent);
  }, [enquiries]);

  const testimonials = useMemo<Testimonial[]>(() => {
    return enquiries
      .filter((enquiry) => enquiry.status === 'contacted' || enquiry.status === 'completed')
      .slice(0, 12)
      .map((enquiry) => ({
        id: enquiry._id,
        customerName: enquiry.customerName,
        customerEmail: enquiry.customerEmail,
        quote: enquiry.message?.trim() || 'Great communication and product quality. Highly recommended.',
        rating: enquiry.status === 'completed' ? 5 : 4,
        productLabel: enquiry.items?.length ? enquiry.items.slice(0, 2).map((item) => item.name).join(', ') : 'Custom order',
        createdAt: enquiry.createdAt,
      }));
  }, [enquiries]);

  const metrics = useMemo(() => {
    const totalRevenue = enquiries.reduce((sum, enquiry) => sum + enquiry.totalAmount, 0);
    const featuredProducts = products.filter((product) => product.featured).length;
    const pendingEnquiries = enquiries.filter((enquiry) => enquiry.status === 'pending').length;
    return { totalRevenue, featuredProducts, pendingEnquiries };
  }, [products, enquiries]);

  const deleteProduct = async (productId: string) => {
    if (!confirm('Are you sure you want to delete this product?')) {
      return;
    }
    try {
      const response = await fetch(`/api/products/${productId}`, { method: 'DELETE' });
      if (response.ok) {
        await refreshData();
      }
    } catch (error) {
      console.error('Error deleting product:', error);
    }
  };

  const updateEnquiryStatus = async (enquiryId: string, nextStatus: Enquiry['status']) => {
    try {
      const response = await fetch(`/api/enquiries/${enquiryId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: nextStatus }),
      });
      if (response.ok) {
        setEnquiries((prev) => prev.map((enquiry) => (enquiry._id === enquiryId ? { ...enquiry, status: nextStatus } : enquiry)));
      }
    } catch (error) {
      console.error('Error updating enquiry status:', error);
    }
  };

  if (status === 'loading') {
    return (
      <div className="min-h-[75vh] flex items-center justify-center">
        <div className="h-10 w-10 rounded-full border-4 border-primary/40 border-t-primary animate-spin" />
      </div>
    );
  }

  const sidebarContent = (
    <div className="h-full flex flex-col">
      <div className={`flex items-center ${isSidebarCollapsed ? 'justify-center' : 'justify-between'} px-4 py-4 border-b border-primary/20`}>
        {!isSidebarCollapsed && (
          <div>
            <p className="text-sm text-white/60">Admin Workspace</p>
            <h2 className="text-lg font-semibold text-white">Vamboo Woods</h2>
          </div>
        )}
        <button
          onClick={() => setIsSidebarCollapsed((prev) => !prev)}
          className="hidden md:inline-flex h-9 w-9 items-center justify-center rounded-lg border border-primary/20 bg-white/5 text-white/70 hover:text-white"
        >
          {isSidebarCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
        </button>
      </div>

      <nav className="px-3 py-4 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = item.key === activeSection;
          return (
            <button
              key={item.key}
              onClick={() => {
                setActiveSection(item.key);
                setMobileSidebarOpen(false);
              }}
              className={`w-full flex items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${
                active ? 'bg-primary/20 text-primary border border-primary/30' : 'text-white/75 hover:bg-white/5 hover:text-white'
              }`}
            >
              <Icon size={18} />
              {!isSidebarCollapsed && <span className="text-sm font-medium">{item.label}</span>}
            </button>
          );
        })}
      </nav>

      <div className="mt-auto p-3 border-t border-primary/20">
        <button
          onClick={() => signOut({ callbackUrl: '/login' })}
          className="w-full flex items-center justify-center gap-2 rounded-xl bg-white/5 border border-primary/20 text-white/80 hover:bg-red-500/15 hover:text-red-200 px-3 py-2.5"
        >
          <LogOut size={16} />
          {!isSidebarCollapsed && <span className="text-sm font-medium">Logout</span>}
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-[1600px] px-3 md:px-6 py-4 md:py-6">
        <div className="flex gap-4 md:gap-6">
          <aside
            className={`hidden md:block rounded-2xl border border-primary/20 bg-background-800 backdrop-blur-lg ${
              isSidebarCollapsed ? 'w-[92px]' : 'w-[280px]'
            }`}
          >
            {sidebarContent}
          </aside>

          <div className="flex-1">
            <header className="rounded-2xl border border-primary/20 bg-background-800 backdrop-blur-lg px-4 md:px-6 py-4 mb-4 md:mb-6">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <button
                    className="md:hidden h-9 w-9 inline-flex items-center justify-center rounded-lg border border-primary/20 bg-white/5 text-white/80"
                    onClick={() => setMobileSidebarOpen(true)}
                  >
                    <Menu size={18} />
                  </button>
                  <div>
                    <h1 className="text-xl md:text-2xl font-semibold">Admin Panel</h1>
                    <p className="text-xs md:text-sm text-white/60">Overview and operational control</p>
                  </div>
                </div>

                <button
                  onClick={() => void refreshData()}
                  className="rounded-lg border border-primary/30 bg-primary/10 text-primary hover:bg-primary/20 px-3 py-2 text-sm"
                >
                  Refresh
                </button>
              </div>
            </header>

            {loading ? (
              <div className="rounded-2xl border border-primary/20 bg-background-800 backdrop-blur-lg p-14 flex items-center justify-center">
                <div className="h-10 w-10 rounded-full border-4 border-primary/40 border-t-primary animate-spin" />
              </div>
            ) : (
              <>
                {activeSection === 'dashboard' && (
                  <section className="space-y-4 md:space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                      <div className="rounded-2xl border border-primary/20 bg-background-800 p-5">
                        <p className="text-sm text-white/60">Products</p>
                        <p className="mt-2 text-2xl font-semibold">{products.length}</p>
                        <p className="mt-1 text-xs text-primary">{metrics.featuredProducts} featured</p>
                      </div>
                      <div className="rounded-2xl border border-primary/20 bg-background-800 p-5">
                        <p className="text-sm text-white/60">Categories</p>
                        <p className="mt-2 text-2xl font-semibold">{categories.length}</p>
                        <p className="mt-1 text-xs text-white/50">Catalog coverage</p>
                      </div>
                      <div className="rounded-2xl border border-primary/20 bg-background-800 p-5">
                        <p className="text-sm text-white/60">Customers</p>
                        <p className="mt-2 text-2xl font-semibold">{customers.length}</p>
                        <p className="mt-1 text-xs text-white/50">From enquiries</p>
                      </div>
                      <div className="rounded-2xl border border-primary/20 bg-background-800 p-5">
                        <p className="text-sm text-white/60">Revenue Pipeline</p>
                        <p className="mt-2 text-2xl font-semibold">{currency.format(metrics.totalRevenue)}</p>
                        <p className="mt-1 text-xs text-amber-300">{metrics.pendingEnquiries} pending enquiries</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
                      <div className="xl:col-span-2 rounded-2xl border border-primary/20 bg-background-800 p-5">
                        <div className="flex items-center justify-between mb-4">
                          <h3 className="text-lg font-semibold">Recent Enquiries</h3>
                          <button onClick={() => setActiveSection('enquiries')} className="text-sm text-primary hover:text-primary-200">
                            View all
                          </button>
                        </div>
                        <div className="space-y-3">
                          {enquiries.slice(0, 5).map((enquiry) => (
                            <div key={enquiry._id} className="flex items-center justify-between rounded-xl border border-primary/20 bg-white/5 p-3">
                              <div>
                                <p className="text-sm font-medium">{enquiry.customerName}</p>
                                <p className="text-xs text-white/60">{enquiry.customerEmail}</p>
                              </div>
                              <div className="text-right">
                                <p className="text-sm">{currency.format(enquiry.totalAmount)}</p>
                                <span className={`inline-flex rounded-full px-2 py-0.5 text-[11px] mt-1 ${statusStyles[enquiry.status]}`}>{enquiry.status}</span>
                              </div>
                            </div>
                          ))}
                          {enquiries.length === 0 && <p className="text-sm text-white/60">No enquiries yet.</p>}
                        </div>
                      </div>

                      <div className="rounded-2xl border border-primary/20 bg-background-800 p-5">
                        <div className="flex items-center justify-between mb-4">
                          <h3 className="text-lg font-semibold">Top Categories</h3>
                          <BarChart3 size={18} className="text-primary" />
                        </div>
                        <div className="space-y-3">
                          {categories.slice(0, 6).map((category) => (
                            <div key={category.name}>
                              <div className="flex items-center justify-between text-sm mb-1">
                                <p>{category.name}</p>
                                <p className="text-white/65">{category.count}</p>
                              </div>
                              <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                                <div className="h-full bg-primary rounded-full" style={{ width: `${Math.min(100, category.count * 12)}%` }} />
                              </div>
                            </div>
                          ))}
                          {categories.length === 0 && <p className="text-sm text-white/60">No category data found.</p>}
                        </div>
                      </div>
                    </div>
                  </section>
                )}

                {activeSection === 'products' && (
                  <section className="rounded-2xl border border-primary/20 bg-background-800 p-4 md:p-5">
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                      <h3 className="text-lg md:text-xl font-semibold">Products</h3>
                      <Link
                        href="/admin/products/new"
                        className="inline-flex items-center gap-2 rounded-lg bg-primary text-background hover:bg-primary-200 px-3 py-2 text-sm font-semibold"
                      >
                        <Plus size={16} />
                        Add Product
                      </Link>
                    </div>

                    <div className="overflow-x-auto">
                      <table className="min-w-full text-sm">
                        <thead>
                          <tr className="text-left text-white/60 border-b border-primary/20">
                            <th className="px-3 py-3">Product</th>
                            <th className="px-3 py-3">Category</th>
                            <th className="px-3 py-3">Price</th>
                            <th className="px-3 py-3">Stock</th>
                            <th className="px-3 py-3">Featured</th>
                            <th className="px-3 py-3">Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {products.map((product) => (
                            <tr key={product._id} className="border-b border-white/5">
                              <td className="px-3 py-3">
                                <div className="flex items-center gap-3">
                                  {product.images?.[0] ? (
                                    <Image
                                      className="h-11 w-11 rounded-lg object-cover border border-primary/20"
                                      src={product.images[0]}
                                      alt={product.name}
                                      width={44}
                                      height={44}
                                    />
                                  ) : (
                                    <div className="h-11 w-11 rounded-lg border border-primary/20 bg-white/5" />
                                  )}
                                  <div>
                                    <p className="font-medium">{product.name}</p>
                                    <p className="text-xs text-white/50">{dateLabel(product.createdAt)}</p>
                                  </div>
                                </div>
                              </td>
                              <td className="px-3 py-3 text-white/80">{product.categories?.[0] || '-'}</td>
                              <td className="px-3 py-3">{currency.format(product.price)}</td>
                              <td className="px-3 py-3">
                                <span className={`inline-flex rounded-full px-2 py-0.5 text-xs ${product.inStock ? 'bg-emerald-500/20 text-emerald-200' : 'bg-red-500/20 text-red-200'}`}>
                                  {product.inStock ? `In stock${product.stock !== undefined ? ` (${product.stock})` : ''}` : 'Out of stock'}
                                </span>
                              </td>
                              <td className="px-3 py-3">
                                <span className={`inline-flex rounded-full px-2 py-0.5 text-xs ${product.featured ? 'bg-primary/25 text-primary' : 'bg-white/10 text-white/65'}`}>
                                  {product.featured ? 'Yes' : 'No'}
                                </span>
                              </td>
                              <td className="px-3 py-3">
                                <div className="flex items-center gap-3">
                                  <Link href={`/products/${product._id}`} className="text-white/65 hover:text-white" title="View">
                                    <Eye size={16} />
                                  </Link>
                                  <Link href={`/admin/products/${product._id}/edit`} className="text-primary hover:text-primary-100" title="Edit">
                                    <Pencil size={16} />
                                  </Link>
                                  <button onClick={() => void deleteProduct(product._id)} className="text-red-300 hover:text-red-200" title="Delete">
                                    <Trash2 size={16} />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                      {products.length === 0 && <p className="p-6 text-center text-white/60">No products found.</p>}
                    </div>
                  </section>
                )}

                {activeSection === 'categories' && (
                  <section className="rounded-2xl border border-primary/20 bg-background-800 p-4 md:p-5">
                    <h3 className="text-lg md:text-xl font-semibold mb-5">Categories</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                      {categories.map((category) => (
                        <div key={category.name} className="rounded-xl border border-primary/20 bg-white/5 p-4">
                          <p className="text-sm text-white/60">Category</p>
                          <p className="mt-1 font-semibold text-lg">{category.name}</p>
                          <p className="mt-4 text-xs text-white/55">Products</p>
                          <p className="text-2xl font-semibold text-primary">{category.count}</p>
                        </div>
                      ))}
                    </div>
                    {categories.length === 0 && <p className="text-sm text-white/60">No categories available.</p>}
                  </section>
                )}

                {activeSection === 'customers' && (
                  <section className="rounded-2xl border border-primary/20 bg-background-800 p-4 md:p-5">
                    <h3 className="text-lg md:text-xl font-semibold mb-5">Customers</h3>
                    <div className="overflow-x-auto">
                      <table className="min-w-full text-sm">
                        <thead>
                          <tr className="text-left text-white/60 border-b border-primary/20">
                            <th className="px-3 py-3">Customer</th>
                            <th className="px-3 py-3">Orders</th>
                            <th className="px-3 py-3">Total Value</th>
                            <th className="px-3 py-3">Last Enquiry</th>
                            <th className="px-3 py-3">Status</th>
                          </tr>
                        </thead>
                        <tbody>
                          {customers.map((customer) => (
                            <tr key={customer.email} className="border-b border-white/5">
                              <td className="px-3 py-3">
                                <p className="font-medium">{customer.name}</p>
                                <p className="text-xs text-white/60">{customer.email}</p>
                              </td>
                              <td className="px-3 py-3">{customer.orders}</td>
                              <td className="px-3 py-3">{currency.format(customer.totalSpent)}</td>
                              <td className="px-3 py-3 text-white/75">{dateLabel(customer.lastEnquiryAt)}</td>
                              <td className="px-3 py-3">
                                <span className={`inline-flex rounded-full px-2 py-0.5 text-xs ${statusStyles[customer.lastStatus]}`}>{customer.lastStatus}</span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                      {customers.length === 0 && <p className="p-6 text-center text-white/60">No customer activity yet.</p>}
                    </div>
                  </section>
                )}

                {activeSection === 'enquiries' && (
                  <section className="rounded-2xl border border-primary/20 bg-background-800 p-4 md:p-5">
                    <h3 className="text-lg md:text-xl font-semibold mb-5">Enquiries</h3>
                    <div className="overflow-x-auto">
                      <table className="min-w-full text-sm">
                        <thead>
                          <tr className="text-left text-white/60 border-b border-primary/20">
                            <th className="px-3 py-3">Customer</th>
                            <th className="px-3 py-3">Amount</th>
                            <th className="px-3 py-3">Items</th>
                            <th className="px-3 py-3">Status</th>
                            <th className="px-3 py-3">Date</th>
                          </tr>
                        </thead>
                        <tbody>
                          {enquiries.map((enquiry) => (
                            <tr key={enquiry._id} className="border-b border-white/5">
                              <td className="px-3 py-3">
                                <p className="font-medium">{enquiry.customerName}</p>
                                <p className="text-xs text-white/60">{enquiry.customerEmail}</p>
                              </td>
                              <td className="px-3 py-3">{currency.format(enquiry.totalAmount)}</td>
                              <td className="px-3 py-3">{enquiry.items?.reduce((sum, item) => sum + item.quantity, 0) || 0}</td>
                              <td className="px-3 py-3">
                                <select
                                  value={enquiry.status}
                                  onChange={(event) => void updateEnquiryStatus(enquiry._id, event.target.value as Enquiry['status'])}
                                  className="rounded-md border border-white/20 bg-black/30 px-2 py-1 text-xs"
                                >
                                  <option value="pending">Pending</option>
                                  <option value="contacted">Contacted</option>
                                  <option value="completed">Completed</option>
                                  <option value="cancelled">Cancelled</option>
                                </select>
                              </td>
                              <td className="px-3 py-3 text-white/75">{dateLabel(enquiry.createdAt)}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                      {enquiries.length === 0 && <p className="p-6 text-center text-white/60">No enquiries found.</p>}
                    </div>
                  </section>
                )}

                {activeSection === 'testimonials' && (
                  <section className="rounded-2xl border border-primary/20 bg-background-800 p-4 md:p-5">
                    <div className="flex items-center justify-between mb-5">
                      <h3 className="text-lg md:text-xl font-semibold">Testimonials / Reviews</h3>
                      <span className="text-xs text-white/55">Derived from enquiry activity</span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                      {testimonials.map((testimonial) => (
                        <article key={testimonial.id} className="rounded-xl border border-primary/20 bg-white/5 p-4">
                          <div className="flex items-center justify-between mb-3">
                            <p className="font-semibold">{testimonial.customerName}</p>
                            <div className="flex items-center gap-1 text-amber-300">
                              {Array.from({ length: testimonial.rating }).map((_, idx) => (
                                <Star key={`${testimonial.id}-${idx}`} size={14} fill="currentColor" />
                              ))}
                            </div>
                          </div>
                          <p className="text-sm text-white/85 leading-6">&quot;{testimonial.quote}&quot;</p>
                          <p className="text-xs text-primary mt-3">{testimonial.productLabel}</p>
                          <p className="text-xs text-white/50 mt-2">{testimonial.customerEmail} • {dateLabel(testimonial.createdAt)}</p>
                        </article>
                      ))}
                    </div>
                    {testimonials.length === 0 && (
                      <p className="text-sm text-white/60">No testimonial-ready enquiries yet. Mark enquiries as contacted/completed to surface them here.</p>
                    )}
                  </section>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      {mobileSidebarOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div className="absolute inset-0 bg-black/60" onClick={() => setMobileSidebarOpen(false)} />
          <aside className="absolute left-0 top-0 bottom-0 w-[88%] max-w-[320px] rounded-r-2xl border-r border-primary/20 bg-background-800">
            <button
              onClick={() => setMobileSidebarOpen(false)}
              className="absolute top-4 right-4 h-8 w-8 inline-flex items-center justify-center rounded-md border border-white/20 text-white/80"
            >
              <X size={15} />
            </button>
            {sidebarContent}
          </aside>
        </div>
      )}
    </div>
  );
}

