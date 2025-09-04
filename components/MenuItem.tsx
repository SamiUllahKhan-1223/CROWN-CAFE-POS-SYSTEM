
import React from 'react';
import { MenuItemType } from '../types';

interface MenuItemProps {
  item: MenuItemType;
  onAddToCart: (item: MenuItemType) => void;
}

const MenuItem: React.FC<MenuItemProps> = ({ item, onAddToCart }) => {
  return (
    <div className="bg-white rounded-lg shadow-sm p-4 flex justify-between items-center transition-shadow hover:shadow-lg">
      <div>
        <h4 className="font-semibold text-lg text-stone-700">{item.name}</h4>
        <p className="text-stone-500">Rs. {item.price.toFixed(2)}</p>
      </div>
      <button
        onClick={() => onAddToCart(item)}
        className="bg-amber-800 text-white font-bold py-2 px-4 rounded-md hover:bg-amber-900 transition-colors focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-opacity-50"
      >
        Add
      </button>
    </div>
  );
};

export default MenuItem;
