import React, { useState } from 'react';
import { Button } from './Button';
import { Input } from './Input';
import { Product } from '../types';

interface AddProductFormProps {
  onAddProduct: (product: Omit<Product, 'id'>) => boolean;
}

export const AddProductForm: React.FC<AddProductFormProps> = ({ onAddProduct }) => {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!name.trim() || !price.trim()) {
      setError('All fields are required.');
      return;
    }

    const success = onAddProduct({ name: name.trim(), price: price.trim() });
    
    if (success) {
      setName('');
      setPrice('');
    } else {
      setError('Product already exists.');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
      <h2 className="text-lg font-semibold text-gray-900 mb-4">Add New Product</h2>
      <div className="space-y-4">
        <Input
          id="productName"
          label="Product Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. Wireless Headphones"
        />
        <Input
          id="productPrice"
          label="Price"
          type="text" // Using text to allow "$10" as per requirements, but usually number is better
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          placeholder="e.g. $99"
        />
        {error && (
          <div className="text-red-500 text-sm bg-red-50 p-2 rounded">
            {error}
          </div>
        )}
        <div className="pt-2">
          <Button type="submit" className="w-full sm:w-auto">
            Add Product
          </Button>
        </div>
      </div>
    </form>
  );
};
