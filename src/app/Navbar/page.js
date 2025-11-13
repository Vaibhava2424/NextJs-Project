'use client'
import React, { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="bg-gray-200 p-4 shadow-md">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Logo */}
        <Link href="/">
          <div className="flex items-center space-x-2">
            <Image src="/next.svg" alt="Logo" width={80} height={40} />
          </div>
        </Link>

        {/* Hamburger Button (for small screens) */}
        <button
          className="md:hidden text-gray-800 text-3xl focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? '✖' : '☰'}
        </button>

        {/* Nav Links */}
        <ul className="hidden md:flex space-x-6 font-bold text-black">
          <li><Link href="/" className="hover:text-blue-600 transition">Home</Link></li>
          <li><Link href="/about" className="hover:text-blue-600 transition">About</Link></li>
          <li><Link href="/products" className="hover:text-blue-600 transition">Products</Link></li>
          <li><Link href="/cart" className="hover:text-blue-600 transition">Cart</Link></li>
          <li><Link href="/feedback" className="hover:text-blue-600 transition">Feedback</Link></li>
        </ul>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden mt-3 space-y-2 bg-gray-100 p-4 rounded-lg shadow-lg text-center">
          <Link href="/" className="block py-2 font-semibold text-black hover:text-blue-600 border border-black rounded-xl" onClick={() => setIsOpen(false)}>Home</Link>
          <Link href="/about" className="block py-2 font-semibold text-black hover:text-blue-600 border border-black rounded-xl" onClick={() => setIsOpen(false)}>About</Link>
          <Link href="/products" className="block py-2 font-semibold text-black hover:text-blue-600 border border-black rounded-xl" onClick={() => setIsOpen(false)}>Products</Link>
          <Link href="/cart" className="block py-2 font-semibold text-black hover:text-blue-600 border border-black rounded-xl" onClick={() => setIsOpen(false)}>Cart</Link>
          <Link href="/contact" className="block py-2 font-semibold text-black hover:text-blue-600 border border-black rounded-xl" onClick={() => setIsOpen(false)}>Contact</Link>
        </div>
      )}
    </nav>
  )
}

export default Navbar
