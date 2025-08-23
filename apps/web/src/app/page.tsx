import { ProductCard } from "@/components/ProductCard";
import { CategoryCard } from "@/components/CategoryCard";
import { HeroSection } from "@/components/HeroSection";
import { AIChat } from "@/components/AIChat";

export default function Home() {
  // Mock data - replace with API calls later
  const featuredProducts = [
    {
      id: 1,
      name: "Premium Wireless Headphones",
      price: 199.99,
      image: "/api/placeholder/400/400/3B82F6",
      category: "Electronics"
    },
    {
      id: 2,
      name: "Organic Cotton T-Shirt",
      price: 29.99,
      image: "/api/placeholder/400/400/10B981",
      category: "Clothing"
    },
    {
      id: 3,
      name: "Smart Fitness Watch",
      price: 149.99,
      image: "/api/placeholder/400/400/F59E0B",
      category: "Electronics"
    },
    {
      id: 4,
      name: "Handcrafted Ceramic Mug",
      price: 19.99,
      image: "/api/placeholder/400/400/EF4444",
      category: "Home & Garden"
    }
  ];

  const categories = [
    { name: "Electronics", icon: "📱", count: 156 },
    { name: "Clothing", icon: "👕", count: 89 },
    { name: "Home & Garden", icon: "🏠", count: 234 },
    { name: "Sports", icon: "⚽", count: 67 },
    { name: "Books", icon: "📚", count: 123 },
    { name: "Beauty", icon: "💄", count: 78 }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <HeroSection />
      
      {/* Categories Section */}
      <section className="py-16 px-4 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Shop by Category</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Discover amazing products across all categories. From electronics to fashion, 
            we have everything you need.
          </p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {categories.map((category) => (
            <CategoryCard key={category.name} {...category} />
          ))}
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-16 px-4 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Featured Products</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Handpicked products that our customers love. Quality guaranteed.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 px-4 bg-indigo-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Stay Updated with Latest Offers
          </h2>
          <p className="text-indigo-100 mb-8 max-w-2xl mx-auto">
            Subscribe to our newsletter and be the first to know about new products, 
            exclusive deals, and special promotions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-md border-0 text-gray-900 placeholder-gray-500 focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-indigo-600"
            />
            <button className="px-6 py-3 bg-white text-indigo-600 font-medium rounded-md hover:bg-gray-100 transition-colors">
              Subscribe
            </button>
          </div>
        </div>
      </section>

      {/* AI Chat Component */}
      <AIChat />
    </div>
  );
}
