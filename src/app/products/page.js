'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';

const ProductsPage = () => {
  const [products, setProducts] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [categories, setCategories] = useState([]);
  const [cart, setCart] = useState([]);

  // Fetch products
  useEffect(() => {
    fetch('https://dummyjson.com/products')
      .then(res => res.json())
      .then(data => {
        setProducts(data.products);
        setFiltered(data.products);
        const uniqueCategories = ['All', ...new Set(data.products.map(p => p.category))];
        setCategories(uniqueCategories);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

// ✅ Load cart safely after client hydration
useEffect(() => {
  if (typeof window === 'undefined') return;

  const savedCart = localStorage.getItem('cart');
  if (savedCart) {
    try {
      const parsedCart = JSON.parse(savedCart);
      if (Array.isArray(parsedCart)) {
        setCart(parsedCart);
        console.log("🛒 Cart restored from localStorage:", parsedCart);
      }
    } catch (e) {
      console.error("❌ Failed to parse saved cart:", e);
    }
  }
}, []);

// ✅ Save cart to localStorage when it changes (with small debounce)
useEffect(() => {
  if (typeof window === 'undefined') return;
  if (!Array.isArray(cart)) return;

  const timeout = setTimeout(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
    console.log("💾 Cart saved to localStorage:", cart);
  }, 200);

  return () => clearTimeout(timeout);
}, [cart]);



  // Add to Cart
  const addToCart = (product) => {
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
      setCart(cart.map(item =>
        item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
      ));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  // Increment quantity
  const increment = (productId) => {
    setCart(cart.map(item =>
      item.id === productId ? { ...item, quantity: item.quantity + 1 } : item
    ));
  };

  // Decrement quantity
  const decrement = (productId) => {
    setCart(cart.map(item =>
      item.id === productId
        ? { ...item, quantity: item.quantity - 1 }
        : item
    ).filter(item => item.quantity > 0)); // remove if quantity becomes 0
  };

  // Handle Search & Filter
  useEffect(() => {
    let filteredData = products;

    if (category !== 'All') {
      filteredData = filteredData.filter(p => p.category === category);
    }

    if (search.trim() !== '') {
      filteredData = filteredData.filter(p =>
        p.title.toLowerCase().includes(search.toLowerCase()) ||
        p.category.toLowerCase().includes(search.toLowerCase())
      );
    }

    setFiltered(filteredData);
  }, [search, category, products]);

  return (
    <div className="p-6 min-h-screen bg-white/5 text-gray-300">
      <h1 className="text-4xl font-bold mb-4 text-center">🛍 Explore Our Products</h1>
      <p className="text-center text-gray-400 mb-8">
        Browse from multiple categories. Search, filter, and add products to your cart!
      </p>

      {/* Search & Filter Bar */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-8 bg-gray-900/10 p-4 rounded-xl border border-gray-600">
        <input
          type="text"
          placeholder="🔍 Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full sm:w-1/2 p-2 rounded-lg bg-gray-900 text-gray-100 border border-gray-700 focus:outline-none focus:ring focus:ring-gray-400"
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="p-2 rounded-lg bg-gray-900 text-gray-100 border border-gray-700 focus:outline-none"
        >
          {categories.map((cat, i) => (
            <option key={i} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      {/* Products Grid */}
      {loading ? (
        <p className="text-center text-gray-400">Loading products...</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filtered.map(product => {
            const inCart = cart.find(item => item.id === product.id);
            return (
              <div
                key={product.id}
                className="border border-gray-600 bg-white/10 rounded-lg p-4 shadow-md hover:shadow-lg hover:-translate-y-1 transition cursor-pointer"
              >
                <Link href={`/products/${product.id}`}>
                  <img
                    src={product.thumbnail}
                    alt={product.title}
                    className="h-40 w-full object-cover bg-gray-200 rounded-md mb-2"
                  />
                </Link>

                <div className="flex flex-col justify-between h-50 p-2 rounded-lg">
                  <h2 className="font-semibold text-gray-200 text-lg">{product.title}</h2>
                  <p className="text-gray-400 text-sm mb-1">{product.category}</p>
                  <p className="font-bold text-gray-200 mb-3">${product.price}</p>

                  {/* Add to Cart / Quantity Controls */}
                  {!inCart ? (
                    <button
                      onClick={() => addToCart(product)}
                      className="w-full bg-gray-900/10 hover:bg-gray-900/20 text-gray-200 py-2 border border-gray-300 rounded-lg transition"
                    >
                      🛒 Add to Cart
                    </button>
                  ) : (
                    <div>
                      <div className="flex items-center justify-between border border-gray-300 rounded-lg py-2 px-4 bg-gray-900/20">
                      <button
                        onClick={() => decrement(product.id)}
                        className="px-3 py-1 bg-gray-800 hover:bg-gray-700 text-gray-100 rounded"
                      >
                        ➖
                      </button>
                      <span className="text-gray-100 font-semibold">
                        {inCart.quantity}
                      </span>
                      <button
                        onClick={() => increment(product.id)}
                        className="px-3 py-1 bg-gray-800 hover:bg-gray-700 text-gray-100 rounded"
                      >
                        ➕
                      </button>
                      
                    </div>

                    <div className="flex justify-center mt-4 items-center">
                      <Link href="/cart">
                        <button className="px-4 py-2 text-center bg-white p-2 rounded hover:text-blue-600  text-black font-bold border border-black">
                          View Cart...
                        </button>
                      </Link>
                    </div>

                  </div>

                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default dynamic(() => Promise.resolve(ProductsPage), { ssr: false });
