"use client";

import { useState } from "react";
import Link from "next/link";

interface ProductCardProps {
  id: number;
  name: string;
  price: number;
  image: string;
  category: string;
}

export function ProductCard({ id, name, price, image, category }: ProductCardProps) {
  // Extract color from image path for placeholder
  const getColorFromPath = (path: string) => {
    const match = path.match(/\/([A-F0-9]{6})$/);
    return match ? `#${match[1]}` : '#3B82F6';
  };

  const bgColor = getColorFromPath(image);

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      <Link href={`/products/${id}`}>
        <div className="relative h-48 w-full cursor-pointer" style={{ backgroundColor: bgColor }}>
          <div className="absolute inset-0 flex items-center justify-center text-white text-4xl font-bold">
            {name.charAt(0)}
          </div>
          <div className="absolute top-2 right-2 bg-indigo-600 text-white text-xs px-2 py-1 rounded">
            {category}
          </div>
        </div>
      </Link>
      
      <div className="p-4">
        <Link href={`/products/${id}`}>
          <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2 cursor-pointer hover:text-indigo-600 transition-colors">
            {name}
          </h3>
        </Link>
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-indigo-600">
            ${price.toFixed(2)}
          </span>
          <button className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 transition-colors">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
