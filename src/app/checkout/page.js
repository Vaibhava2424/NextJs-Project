'use client';

import React from 'react';
import Link from 'next/link';

export default function CheckoutPage() {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gray-900 text-gray-100 p-6">
      <div className="bg-gray-800/70 rounded-xl shadow-lg p-8 max-w-md w-full text-center">
        <h1 className="text-4xl font-bold mb-4 text-green-400">🎉 Order Confirmed!</h1>
        <p className="text-gray-300 mb-6">
          Thank you for your purchase. Your order has been successfully placed and is being processed.
        </p>
        <Link
          href="/"
          className="inline-block px-6 py-3 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-lg transition"
        >
          Continue Shopping
        </Link>
      </div>
    </div>
  );
}
