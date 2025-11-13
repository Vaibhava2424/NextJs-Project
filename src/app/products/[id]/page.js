'use client';
import React, { use, useEffect, useState } from 'react';
import dynamic from 'next/dynamic';

// dynamically import react-slick to avoid SSR issues
const Slider = dynamic(() => import('react-slick'), { ssr: false });
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

export default function ProductDetail({ params }) {
  const { id } = use(params); // unwrap the params Promise safely
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(`https://dummyjson.com/products/${id}`)
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch product');
        return res.json();
      })
      .then(data => {
        setProduct(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setError(err.message);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <p className="p-6 text-center text-gray-400">Loading product...</p>;
  if (error) return <p className="p-6 text-center text-red-500">Error: {error}</p>;
  if (!product) return <p className="p-6 text-center text-gray-400">No product found.</p>;

  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 600,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    arrows: true,
  };

  return (
    <div className=" m-6 p-6 max-w-5xl mx-auto space-y-8 bg-gray-800 text-gray-200 min-h-screen">
      {/* Title and Thumbnail */}
      <div className="flex flex-col bg-gray-900 p-6 sm:flex-row gap-6">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="w-full sm:w-1/2 h-72 object-cover rounded-lg shadow-md border bg-gray-200 border-gray-700"
        />
        <div className="flex flex-col justify-center space-y-2">
          <h1 className="text-3xl font-bold text-white">{product.title}</h1>
          <p className="text-gray-400">{product.description}</p>
        </div>
      </div>
<h2 className="text-2xl font-semibold text-gray-300 mb-4">Product Details</h2>
      {/* Key-Value Details */}
      <div className="bg-gray-900 border border-gray-800 rounded-lg p-6 space-y-4 shadow-md">
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-gray-300">
          <p><span className="font-semibold text-white">ID:</span> {product.id}</p>
          <p><span className="font-semibold text-white">Brand:</span> {product.brand}</p>
          <p><span className="font-semibold text-white">SKU:</span> {product.sku}</p>
          <p><span className="font-semibold text-white">Category:</span> {product.category}</p>
          <p><span className="font-semibold text-white">Price:</span> ${product.price}</p>
          <p><span className="font-semibold text-white">Discount:</span> {product.discountPercentage}%</p>
          <p><span className="font-semibold text-white">Rating:</span> {product.rating}</p>
          <p><span className="font-semibold text-white">Stock:</span> {product.stock}</p>
          <p><span className="font-semibold text-white">Weight:</span> {product.weight}g</p>
          <p><span className="font-semibold text-white">Availability:</span> {product.availabilityStatus}</p>
          <p><span className="font-semibold text-white">Warranty:</span> {product.warrantyInformation}</p>
          <p><span className="font-semibold text-white">Shipping:</span> {product.shippingInformation}</p>
          <p><span className="font-semibold text-white">Return Policy:</span> {product.returnPolicy}</p>
          <p><span className="font-semibold text-white">Minimum Order:</span> {product.minimumOrderQuantity}</p>

          {/* Dimensions */}
          <div className="sm:col-span-2">
            <p className="font-semibold text-white">Dimensions:</p>
            <p className="ml-4 text-gray-300">Width: {product.dimensions.width} cm</p>
            <p className="ml-4 text-gray-300">Height: {product.dimensions.height} cm</p>
            <p className="ml-4 text-gray-300">Depth: {product.dimensions.depth} cm</p>
          </div>

          {/* Tags */}
          <div className="sm:col-span-2">
            <p className="font-semibold text-white">Tags:</p>
            <div className="flex flex-wrap gap-2 mt-1">
              {product.tags.map((tag, i) => (
                <span key={i} className="px-3 py-1 text-sm bg-gray-800 rounded-full border border-gray-700">
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          {/* Meta Info */}
          <div className="sm:col-span-2">
            <p className="font-semibold text-white">Meta Info:</p>
            <p className="ml-4 text-gray-300">Barcode: {product.meta.barcode}</p>
            <p className="ml-4 text-gray-300">Created At: {new Date(product.meta.createdAt).toLocaleString()}</p>
            <p className="ml-4 text-gray-300">Updated At: {new Date(product.meta.updatedAt).toLocaleString()}</p>
          </div>
        </div>
</div>  
        {/* Reviews */}
                      <h3 className="text-2xl font-semibold text-gray-300 mb-5">Reviews</h3>

        <div className="bg-gray-900 border border-gray-800 rounded-lg p-6 space-y-4 shadow-md">
        <div className="mt-6">
         
          {product.reviews.map((review, i) => (
            <div key={i} className="border-t border-gray-700 py-2">
              <p className="text-yellow-400 font-semibold">⭐ {review.rating}</p>
              <p className="italic text-gray-300">"{review.comment}"</p>
              <p className="text-gray-500 text-sm">- {review.reviewerName} ({review.reviewerEmail})</p>
            </div>
          ))}
        </div>
        </div>

         
      
    </div>
  );
}
