import { Footprints, ShoppingBag, Tag, Plus } from 'lucide-react';
import { Product, Category, CATEGORIES } from '@/types/pos';

interface ProductGridProps {
  products: Product[];
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  onAddToCart: (product: Product) => void;
}

const IconMap: Record<string, React.ReactNode> = {
  Footprints: <Footprints size={48} />,
  ShoppingBag: <ShoppingBag size={48} />,
  Tag: <Tag size={48} />,
};

export function ProductGrid({
  products,
  selectedCategory,
  onCategoryChange,
  onAddToCart,
}: ProductGridProps) {
  return (
    <div className="animate-fade-in">
      {/* Category Pills */}
      <div className="flex gap-3 mb-8 overflow-x-auto pb-2 scrollbar-hide">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            onClick={() => onCategoryChange(cat.id)}
            className={`category-pill ${
              selectedCategory === cat.id ? 'category-active' : 'category-inactive'
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {products.map((product) => (
          <div
            key={product.id}
            onClick={() => onAddToCart(product)}
            className="card-product group relative overflow-hidden text-card-foreground"
          >
            <div className="aspect-square bg-background rounded-5xl overflow-hidden mb-4 relative">
              {product.image ? (
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform group-hover:scale-110"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-primary">
                  {IconMap[product.icon || 'Tag'] || <Tag size={48} />}
                </div>
              )}
            </div>
            <div className="px-4 pb-4">
              <h3 className="font-black text-xl mb-1 truncate">{product.name}</h3>
              <p className="font-black text-3xl text-primary italic">
                {product.price}{' '}
                <span className="text-xs font-bold not-italic">ج.م</span>
              </p>
            </div>
            <div className="absolute top-6 left-6 opacity-0 group-hover:opacity-100 transition-all transform scale-0 group-hover:scale-110">
              <div className="bg-background text-primary p-2 rounded-full border-2 border-primary">
                <Plus size={24} strokeWidth={4} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
