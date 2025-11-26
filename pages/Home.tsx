import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AddProductForm } from '../components/AddProductForm';
import { SearchBar } from '../components/SearchBar';
import { ProductList } from '../components/ProductList';
import { Button } from '../components/Button';
import { logoutUser } from '../services/authService';
import { Product } from '../types';
import { LogOut, Package } from 'lucide-react';

export const Home: React.FC = () => {
  const navigate = useNavigate();
  // "Local Array" state for products
  const [products, setProducts] = useState<Product[]>([
    { id: '1', name: 'Product 1', price: '$10' },
    { id: '2', name: 'Product 2', price: '$20' },
  ]);
  const [searchQuery, setSearchQuery] = useState('');

  const handleLogout = () => {
    logoutUser();
    navigate('/login');
  };

  const handleAddProduct = (newProduct: Omit<Product, 'id'>): boolean => {
    // Check for duplicacy
    const exists = products.some(
      (p) => p.name.toLowerCase() === newProduct.name.toLowerCase()
    );

    if (exists) {
      return false;
    }

    const productWithId: Product = {
      ...newProduct,
      id: Math.random().toString(36).substr(2, 9),
    };

    setProducts((prev) => [...prev, productWithId]);
    return true;
  };

  const handleRemoveProduct = (id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <Package className="h-8 w-8 text-indigo-600" />
              <span className="ml-2 text-xl font-bold text-gray-900">ProductManager</span>
            </div>
            <div className="flex items-center">
              <Button variant="secondary" onClick={handleLogout} className="flex items-center">
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto py-10 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column: Add Product */}
          <div className="lg:col-span-1">
            <AddProductForm onAddProduct={handleAddProduct} />
          </div>

          {/* Right Column: Search and List */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Products</h2>
              <div className="mb-6">
                <SearchBar value={searchQuery} onChange={setSearchQuery} />
              </div>
              <ProductList 
                products={filteredProducts} 
                onRemove={handleRemoveProduct} 
              />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
