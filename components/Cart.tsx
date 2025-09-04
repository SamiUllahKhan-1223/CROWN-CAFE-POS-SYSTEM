
import React, { useMemo } from 'react';
import { CartItemType } from '../types';
import CartItem from './CartItem';

interface CartProps {
  items: CartItemType[];
  customerName: string;
  onCustomerNameChange: (name: string) => void;
  onQuantityChange: (id: number, quantity: number) => void;
  onRemove: (id: number) => void;
  onGenerateBill: () => void;
}

const Cart: React.FC<CartProps> = ({ items, customerName, onCustomerNameChange, onQuantityChange, onRemove, onGenerateBill }) => {
  const totalAmount = useMemo(() => {
    return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }, [items]);

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 sticky top-8">
      <h2 className="text-3xl font-bold text-amber-900 mb-6 border-b-2 border-amber-200 pb-3">Current Order</h2>
      <div className="mb-4">
        <label htmlFor="customerName" className="block text-sm font-medium text-stone-600 mb-1">
          Customer Name (Optional)
        </label>
        <input
          type="text"
          id="customerName"
          value={customerName}
          onChange={(e) => onCustomerNameChange(e.target.value)}
          placeholder="Enter name for the bill"
          className="w-full px-3 py-2 border border-stone-300 rounded-md shadow-sm focus:outline-none focus:ring-amber-500 focus:border-amber-500"
        />
      </div>

      <div className="space-y-4 max-h-96 overflow-y-auto pr-2">
        {items.length > 0 ? (
          items.map(item => (
            <CartItem
              key={item.id}
              item={item}
              onQuantityChange={onQuantityChange}
              onRemove={onRemove}
            />
          ))
        ) : (
          <p className="text-stone-500 text-center py-8">Your cart is empty.</p>
        )}
      </div>

      {items.length > 0 && (
        <div className="mt-6 pt-6 border-t-2 border-dashed border-stone-300">
          <div className="flex justify-between items-center text-xl font-bold text-stone-800">
            <span>Total:</span>
            <span>Rs. {totalAmount.toFixed(2)}</span>
          </div>
          <button
            onClick={onGenerateBill}
            className="w-full mt-6 bg-amber-600 text-white font-bold py-3 px-4 rounded-lg text-lg hover:bg-amber-700 transition-colors focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-opacity-75"
          >
            Generate Bill
          </button>
        </div>
      )}
    </div>
  );
};

export default Cart;
