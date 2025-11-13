'use client';
import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="p-6 max-w-6xl mx-auto space-y-10">

      {/* Hero Section */}
      <section className="text-center bg-gray-900 rounded-xl p-10 shadow-lg">
        <h1 className="text-5xl font-bold mb-4 text-gray-100">Welcome to Our Store</h1>
        <p className="text-lg text-gray-300 mb-6">
          Discover a wide range of products tailored just for you.
        </p>
        <Link href="/products">
          <button className="bg-black text-white px-6 py-3 rounded-md hover:bg-gray-400 transition">
            Explore Now
          </button>
        </Link>
      </section>

      {/* Featured Products Section */}
      <section>
        <h2 className="text-3xl font-bold mb-6 text-gray-900">Featured Products</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

          {/* Product 1 */}
          <div className="border rounded-lg p-4 shadow hover:shadow-lg transition">
            <div className="w-full h-48 overflow-hidden rounded-md mb-3">
              <img
                src="https://res.cloudinary.com/dodfv5sbg/image/upload/v1759992480/shopping_wlnrtp.webp"
                alt="Smart Watch"
                className="w-full h-full object-cover rounded-md"
              />
            </div>
            <h3 className="font-semibold text-lg">Smart Watch</h3>
            <p className="text-gray-500">Electronics</p>
            <p className="font-bold mt-1">$199</p>
          </div>

          {/* Product 2 */}
          <div className="border rounded-lg p-4 shadow hover:shadow-lg transition">
            <div className="w-full h-48 overflow-hidden rounded-md mb-3">
              <img
                src="https://res.cloudinary.com/dodfv5sbg/image/upload/v1760085054/shopping_mclwdf.webp"
                alt="I Phone 16"
                className="w-full h-full object-cover rounded-md"
              />
            </div>
            <h3 className="font-semibold text-lg">I Phone 16</h3>
            <p className="text-gray-500">Electronics</p>
            <p className="font-bold mt-1">$299</p>
          </div>

          {/* Product 3 */}
          <div className="border rounded-lg p-4 shadow hover:shadow-lg transition">
            <div className="w-full h-48 overflow-hidden rounded-md mb-3">
              <img
                src="https://res.cloudinary.com/dodfv5sbg/image/upload/v1760085100/shopping_ynu2iu.webp"
                alt="Bracelet"
                className="w-full h-full object-cover rounded-md"
              />
            </div>
            <h3 className="font-semibold text-lg">Bracelet</h3>
            <p className="text-gray-500">Fashion</p>
            <p className="font-bold mt-1">$99</p>
          </div>

          {/* Product 4 */}
          <div className="border rounded-lg p-4 shadow hover:shadow-lg transition">
            <div className="w-full h-48 overflow-hidden rounded-md mb-3">
              <img
                src="https://res.cloudinary.com/dodfv5sbg/image/upload/v1760085128/shopping_ldrsj1.webp"
                alt="Leather Jacket"
                className="w-full h-full object-cover rounded-md"
              />
            </div>
            <h3 className="font-semibold text-lg">Leather Jacket</h3>
            <p className="text-gray-500">Fashion</p>
            <p className="font-bold mt-1">$149</p>
          </div>

        </div>
      </section>

      {/* About Section */}
      <h2 className="text-3xl font-bold mb-4 text-gray-400">About Our Store</h2>
      <section className="bg-gray-800 rounded-xl p-6 shadow">
        <p className="text-gray-100 mb-2">
          Our store offers a wide selection of products ranging from fashion accessories to electronics.
          We carefully curate our inventory to provide quality and style for every customer.
        </p>
        <p className="text-gray-300 mb-2">
          Our goal is to make shopping easy, fun, and convenient. Whether you're looking for trendy jewelry,
          smart gadgets, or everyday essentials, we've got you covered.
        </p>
        <p className="text-gray-400">
          We constantly update our catalog to include the latest trends and products that meet your needs.
          Your satisfaction is our top priority!
        </p>
      </section>

      {/* Why Choose Us Section */}
      <section>
        <h2 className="text-3xl font-bold mb-6 text-gray-400">Why Choose Us</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          <div className="bg-gray-100 p-6 rounded-lg shadow text-center">
            <h3 className="font-semibold text-xl text-black mb-2">Quality Products</h3>
            <p className="text-gray-600">
              We provide only carefully selected, high-quality items for our customers.
            </p>
          </div>
          <div className="bg-gray-200 p-6 rounded-lg shadow text-center">
            <h3 className="font-semibold text-xl text-black mb-2">Fast Delivery</h3>
            <p className="text-gray-600">
              Quick and reliable delivery to ensure your products reach you on time.
            </p>
          </div>
          <div className="bg-gray-300 p-6 rounded-lg shadow text-center">
            <h3 className="font-semibold text-xl text-black mb-2">Excellent Support</h3>
            <p className="text-gray-600">
              Our support team is always ready to help with any questions or issues.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Call-to-Action */}
      <section className="bg-gray-800 text-white p-10 rounded-xl text-center shadow-lg">
        <h2 className="text-3xl font-bold mb-4">Have Questions?</h2>
        <p className="mb-6">
          Reach out to us anytime! We're here to assist you with anything you need.
        </p>
        <Link href="/contact">
          <button className="bg-white text-blue-600 px-6 py-3 rounded-md font-semibold hover:bg-gray-100 transition">
            Contact Us
          </button>
        </Link>
      </section>

    </div>
  );
}
