
import React from 'react';
import { CartItemType } from '../types';

interface CartItemProps {
  item: CartItemType;
  onQuantityChange: (id: number, quantity: number) => void;
  onRemove: (id: number) => void;
}

const TrashIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
      <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
    </svg>
);

const CartItem: React.FC<CartItemProps> = ({ item, onQuantityChange, onRemove }) => {
  const handleQuantityInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value, 10);
    onQuantityChange(item.id, isNaN(value) ? 1 : value);
  };
  
  return (
    <div className="flex items-center justify-between bg-stone-50 p-3 rounded-md">
      <div className="flex-grow">
        <p className="font-semibold text-stone-800">{item.name}</p>
        <p className="text-sm text-stone-500">
          Rs. {item.price.toFixed(2)}
        </p>
      </div>
      <div className="flex items-center space-x-3">
        <input
          type="number"
          min="1"
          value={item.quantity}
          onChange={handleQuantityInput}
          className="w-16 text-center border border-stone-300 rounded-md shadow-sm focus:outline-none focus:ring-amber-500 focus:border-amber-500"
        />
        <button
          onClick={() => onRemove(item.id)}
          className="text-red-500 hover:text-red-700 p-1 rounded-full hover:bg-red-100 transition-colors"
          aria-label={`Remove ${item.name}`}
        >
          <TrashIcon/>
        </button>
      </div>
    </div>
  );
};

export default CartItem;
