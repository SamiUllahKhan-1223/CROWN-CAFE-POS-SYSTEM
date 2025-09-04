
import React, { useState, useMemo } from 'react';
import { MenuItemType, CartItemType } from './types';
import { MENU_ITEMS } from './constants';
import { generateBillPdf } from './services/pdfService';
import Header from './components/Header';
import MenuItem from './components/MenuItem';
import Cart from './components/Cart';

const App: React.FC = () => {
  const [cartItems, setCartItems] = useState<CartItemType[]>([]);
  const [customerName, setCustomerName] = useState<string>('');

  const teaMenu = useMemo(() => MENU_ITEMS.filter(item => item.category === 'tea'), []);
  const snacksMenu = useMemo(() => MENU_ITEMS.filter(item => item.category === 'snack'), []);

  const handleAddToCart = (item: MenuItemType) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(cartItem => cartItem.id === item.id);
      if (existingItem) {
        return prevItems.map(cartItem =>
          cartItem.id === item.id
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        );
      }
      return [...prevItems, { ...item, quantity: 1 }];
    });
  };

  const handleRemoveFromCart = (id: number) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== id));
  };

  const handleQuantityChange = (id: number, quantity: number) => {
    if (quantity < 1) {
      handleRemoveFromCart(id);
      return;
    }
    setCartItems(prevItems =>
      prevItems.map(item =>
        item.id === id ? { ...item, quantity: quantity } : item
      )
    );
  };

  const handleGenerateBill = () => {
    if (cartItems.length === 0) {
      alert('Your cart is empty. Please add items before generating a bill.');
      return;
    }
    generateBillPdf(cartItems, customerName);
  };

  return (
    <div className="min-h-screen font-sans text-stone-800">
      <Header />
      <main className="container mx-auto p-4 md:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <h2 className="text-3xl font-bold text-amber-900 mb-6">Menu</h2>
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-semibold text-amber-800 border-b-2 border-amber-200 pb-2 mb-4">Tea</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {teaMenu.map(item => (
                    <MenuItem key={item.id} item={item} onAddToCart={handleAddToCart} />
                  ))}
                </div>
              </div>
              <div>
                <h3 className="text-2xl font-semibold text-amber-800 border-b-2 border-amber-200 pb-2 mb-4">Rolls & Snacks</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {snacksMenu.map(item => (
                    <MenuItem key={item.id} item={item} onAddToCart={handleAddToCart} />
                  ))}
                </div>
              </div>
            </div>
          </div>
          <div className="lg:col-span-1">
            <Cart
              items={cartItems}
              customerName={customerName}
              onCustomerNameChange={setCustomerName}
              onQuantityChange={handleQuantityChange}
              onRemove={handleRemoveFromCart}
              onGenerateBill={handleGenerateBill}
            />
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
