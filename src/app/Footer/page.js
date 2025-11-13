import React from 'react'

function Page() {
  return (
    <div>
      <footer className="bg-gray-900 p-8 mt-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 text-gray-700">
          
          {/* About Section */}
          <div>
            <h3 className="text-lg text-gray-300 font-semibold mb-3">About Us</h3>
            <p className="text-gray-200">
              We are a team dedicated to providing high-quality products and services to our customers worldwide.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-gray-300 mb-3">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-300 hover:text-gray-400">Home</a></li>
              <li><a href="#" className="text-gray-300 hover:text-gray-400">Services</a></li>
              <li><a href="#" className="text-gray-300 hover:text-gray-400">Products</a></li>
              <li><a href="#" className="text-gray-300 hover:text-gray-400">Contact</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold text-gray-200 mb-3">Contact</h3>
            <p className="text-gray-300">123 Main Street, City, Country</p>
            <p className="text-gray-300">Email: info@yourcompany.com</p>
            <p className="text-gray-300">Phone: +123 456 7890</p>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-lg text-gray-300 font-semibold mb-3">Newsletter</h3>
            <p className="text-gray-300 mb-2">Subscribe to get the latest updates:</p>
            <form className="flex flex-col space-y-2">
              <input
                type="email"
                placeholder="Enter your email"
                className=" text-gray-300 p-2 rounded border border-gray-300 focus:outline-none focus:ring-2 "
              />
              <button
                type="submit"
                className="bg-gray-800 text-white p-2 rounded hover:bg-gray-900 transition"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="mt-8 border-t border-gray-300 pt-4 text-center text-gray-300">
          &copy; {new Date().getFullYear()} Your Company. All rights reserved.
        </div>
      </footer>
    </div>
  )
}

export default Page
