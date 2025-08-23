import Link from "next/link";

interface CategoryCardProps {
  name: string;
  icon: string;
  count: number;
}

export function CategoryCard({ name, icon, count }: CategoryCardProps) {
  return (
    <Link href={`/categories/${name.toLowerCase().replace(/\s+/g, '-')}`}>
      <div className="bg-white rounded-lg shadow-md p-6 text-center hover:shadow-lg transition-all hover:-translate-y-1 cursor-pointer">
        <div className="text-4xl mb-3">{icon}</div>
        <h3 className="font-semibold text-gray-900 mb-2">{name}</h3>
        <p className="text-sm text-gray-600">{count} products</p>
      </div>
    </Link>
  );
}
