'use client';

import { useState } from 'react';
import { Search, Filter, SortAsc, SortDesc } from 'lucide-react';
import ProductGrid from '@/components/ProductGrid';
import { categories } from '@/data';

const ProductsPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [sortBy, setSortBy] = useState('createdAt');
  const [sortOrder, setSortOrder] = useState('desc' as 'asc' | 'desc');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  const handleSort = (field: string) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortOrder('asc');
    }
  };

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedCategory('');
    setMinPrice('');
    setMaxPrice('');
    setSortBy('createdAt');
    setSortOrder('desc');
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-12 text-center">
          <span className="text-sm font-medium text-primary tracking-wider uppercase">Complete Collection</span>
          <h1 className="text-4xl md:text-6xl font-display font-light text-white mt-4 mb-6">
            All Products
          </h1>
          <p className="text-xl text-white/80 max-w-3xl mx-auto leading-relaxed">
            Discover our complete collection of exceptional handcrafted masterpieces, each representing the finest in traditional Indian craftsmanship
          </p>
        </div>

        {/* Search and Filters */}
        <div className="bg-background-700 rounded-xl shadow-sm border border-primary/20 p-8 mb-12">
          {/* Search Bar */}
          <div className="relative mb-8">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/40" size={20} />
            <input
              type="text"
              placeholder="Search our luxury collection..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-4 border border-primary/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300 bg-background-600 text-white placeholder-white/40"
            />
          </div>

          {/* Filter Toggle */}
          <div className="flex items-center justify-between mb-6">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center space-x-2 text-white/80 hover:text-white font-medium transition-colors duration-300 px-4 py-2 hover:bg-white/10 rounded-lg"
            >
              <Filter size={18} />
              <span>Filters</span>
            </button>
            
            {/* Sort Options */}
            <div className="flex items-center space-x-3">
              <span className="text-white/80 font-medium text-sm">Sort by:</span>
              <button
                onClick={() => handleSort('name')}
                className={`flex items-center space-x-1 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                  sortBy === 'name' ? 'bg-primary text-background shadow-lg' : 'bg-white/10 text-white/80 hover:bg-white/20'
                }`}
              >
                <span>Name</span>
                {sortBy === 'name' && (sortOrder === 'asc' ? <SortAsc size={14} /> : <SortDesc size={14} />)}
              </button>
              <button
                onClick={() => handleSort('price')}
                className={`flex items-center space-x-1 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                  sortBy === 'price' ? 'bg-primary text-background shadow-lg' : 'bg-white/10 text-white/80 hover:bg-white/20'
                }`}
              >
                <span>Price</span>
                {sortBy === 'price' && (sortOrder === 'asc' ? <SortAsc size={14} /> : <SortDesc size={14} />)}
              </button>
              <button
                onClick={() => handleSort('createdAt')}
                className={`flex items-center space-x-1 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                  sortBy === 'createdAt' ? 'bg-primary text-background shadow-lg' : 'bg-white/10 text-white/80 hover:bg-white/20'
                }`}
              >
                <span>Newest</span>
                {sortBy === 'createdAt' && (sortOrder === 'asc' ? <SortAsc size={14} /> : <SortDesc size={14} />)}
              </button>
            </div>
          </div>

          {/* Filters Panel */}
          {showFilters && (
            <div className="border-t border-primary/20 pt-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Category Filter */}
                <div>
                  <label className="block text-sm font-medium text-white mb-3">
                    Category
                  </label>
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="w-full px-4 py-3 border border-primary/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent bg-background-600 text-white transition-all duration-300"
                  >
                    <option value="">All Categories</option>
                    {categories.map((category) => (
                      <option key={category._id} value={category.name}>
                        {category.name} ({category.count})
                      </option>
                    ))}
                  </select>
                </div>

                {/* Price Range */}
                <div>
                  <label className="block text-sm font-medium text-white mb-3">
                    Price Range
                  </label>
                  <div className="flex space-x-3">
                    <input
                      type="number"
                      placeholder="Min"
                      value={minPrice}
                      onChange={(e) => setMinPrice(e.target.value)}
                      className="w-1/2 px-4 py-3 border border-primary/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent bg-background-600 text-white placeholder-white/40 transition-all duration-300"
                    />
                    <input
                      type="number"
                      placeholder="Max"
                      value={maxPrice}
                      onChange={(e) => setMaxPrice(e.target.value)}
                      className="w-1/2 px-4 py-3 border border-primary/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent bg-background-600 text-white placeholder-white/40 transition-all duration-300"
                    />
                  </div>
                </div>

                {/* Clear Filters */}
                <div className="flex items-end">
                  <button
                    onClick={clearFilters}
                    className="w-full bg-white/10 hover:bg-white/20 text-white px-6 py-3 rounded-xl font-medium transition-all duration-300"
                  >
                    Clear Filters
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Products Grid */}
        <ProductGrid
          category={selectedCategory}
          searchTerm={searchTerm}
          sortBy={sortBy}
          sortOrder={sortOrder}
          minPrice={minPrice ? Number(minPrice) : undefined}
          maxPrice={maxPrice ? Number(maxPrice) : undefined}
        />
      </div>
    </div>
  );
};

export default ProductsPage;
