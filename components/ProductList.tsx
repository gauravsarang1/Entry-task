import React from 'react';
import { Product } from '../types';
import { X } from 'lucide-react';

interface ProductListProps {
  products: Product[];
  onRemove: (id: string) => void;
}

export const ProductList: React.FC<ProductListProps> = ({ products, onRemove }) => {
  if (products.length === 0) {
    return (
      <div className="text-center py-10 bg-white rounded-lg border border-dashed border-gray-300">
        <p className="text-gray-500">No Product Found</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
      <ul className="divide-y divide-gray-200">
        {products.map((product) => (
          <li key={product.id} className="flex items-center justify-between p-4 hover:bg-gray-50 transition-colors">
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 truncate">{product.name}</p>
            </div>
            <div className="flex items-center space-x-4">
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                {product.price}
              </span>
              <button
                onClick={() => onRemove(product.id)}
                className="inline-flex items-center p-1 border border-transparent rounded-full shadow-sm text-white bg-red-500 hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                aria-label="Remove product"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};
