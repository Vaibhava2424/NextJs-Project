'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function CartPage() {
  const [cart, setCart] = useState(null); // null until loaded
  const [checkoutMessage, setCheckoutMessage] = useState('');

  // Load cart from localStorage on client
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const savedCart = JSON.parse(localStorage.getItem('cart')) || [];
      setCart(savedCart);
    }
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    if (cart !== null && typeof window !== 'undefined') {
      localStorage.setItem('cart', JSON.stringify(cart));
    }
  }, [cart]);

  // Increment quantity
  const increment = (id) => {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === id ? { ...item, quantity: (item.quantity || 1) + 1 } : item
      )
    );
  };

  // Decrement quantity (remove if quantity goes to 0)
  const decrement = (id) => {
    setCart((prevCart) =>
      prevCart
        .map((item) =>
          item.id === id
            ? { ...item, quantity: (item.quantity || 1) - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  // Remove item completely
  const removeFromCart = (id) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  };

  // Handle Checkout
  const handleCheckout = () => {
    setCart([]);
    localStorage.removeItem('cart');
    setCheckoutMessage('✅ Products checked out!');

  };

  // Calculate total
  const total = cart?.reduce(
    (acc, item) => acc + item.price * (item.quantity || 1),
    0
  ) || 0;

  // Prevent render before cart is loaded
  if (cart === null) {
    return <p className="text-center text-gray-400 mt-10">Loading cart...</p>;
  }

  return (
    <div className="p-6 min-h-screen bg-black text-gray-200">
      <h1 className="text-4xl font-bold mb-6 text-center text-white">🛒 Your Cart</h1>

      {checkoutMessage && (
        <p className="text-center text-green-400 mb-6 font-semibold">{checkoutMessage}</p>
      )}

      {cart.length === 0 && !checkoutMessage ? (
        <p className="text-center text-gray-400">Your cart is empty.</p>
      ) : (
        <div className="space-y-6 max-w-3xl mx-auto">
          {cart.map((item) => (
            <div
              key={item.id}
              className="flex flex-col sm:flex-row items-center justify-between bg-gray-900/30 border border-gray-800 rounded-lg p-4"
            >
              {/* Left: Image + Info */}
              <div className="flex items-center gap-4">
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  className="w-24 h-24 object-cover rounded-md"
                />
                <div>
                  <h2 className="text-lg font-semibold text-white">{item.title}</h2>
                  <p className="text-gray-400 text-sm">{item.category}</p>
                  <p className="text-gray-300 font-semibold">${item.price.toFixed(2)}</p>
                </div>
              </div>

              {/* Right: Quantity controls + Remove */}
              <div className="flex flex-col sm:flex-row items-center gap-4 mt-3 sm:mt-0">
                <div className="flex items-center gap-3 bg-gray-800/50 px-3 py-2 rounded-lg border border-gray-700">
                  <button
                    onClick={() => decrement(item.id)}
                    className="px-3 py-1 bg-gray-800 hover:bg-gray-700 text-gray-100 rounded"
                  >
                    ➖
                  </button>
                  <span className="font-semibold text-gray-100">{item.quantity || 1}</span>
                  <button
                    onClick={() => increment(item.id)}
                    className="px-3 py-1 bg-gray-800 hover:bg-gray-700 text-gray-100 rounded"
                  >
                    ➕
                  </button>
                </div>

                <button
                  onClick={() => removeFromCart(item.id)}
                  className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}

          {/* Total & Checkout */}
          <div className="text-center mt-6 border-t border-gray-800 pt-4">
            <h2 className="text-2xl font-semibold text-white">Total: ${total.toFixed(2)}</h2>
            <Link href="/checkout">
            <button
              onClick={handleCheckout}
              className="mt-4 px-6 py-2 bg-green-500 hover:bg-green-600 rounded-lg text-white font-semibold"
            >
              Proceed to Checkout
            </button>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
