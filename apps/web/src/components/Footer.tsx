import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-8">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <div className="flex items-center justify-center space-x-2 mb-4">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-lg">S</span>
          </div>
          <span className="text-xl font-bold">ShopHub</span>
        </div>
        <p className="text-gray-300 mb-4">
          Your one-stop destination for quality products at great prices.
        </p>
        <div className="flex justify-center space-x-6 mb-4">
          <Link href="/products" className="text-gray-300 hover:text-white">Products</Link>
          <Link href="/categories" className="text-gray-300 hover:text-white">Categories</Link>
          <Link href="/about" className="text-gray-300 hover:text-white">About</Link>
          <Link href="/contact" className="text-gray-300 hover:text-white">Contact</Link>
        </div>
        <p className="text-gray-400 text-sm">
          © 2025 ShopHub. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
