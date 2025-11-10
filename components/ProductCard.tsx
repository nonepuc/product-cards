import { Product } from '@/types/product';
import { Heart, Trash2, Edit } from 'lucide-react';
import Link from 'next/link';

interface ProductCardProps {
  product: Product;
  onLike: (id: number) => void;
  onDelete: (id: number) => void;
  onEdit?: (product: Product) => void;
}

export default function ProductCard({ product, onLike, onDelete, onEdit }: ProductCardProps) {
  const handleCardClick = (e: React.MouseEvent) => {
    const target = e.target as HTMLElement;
    if (target.closest('button')) {
      return;
    }
  };

  const truncateText = (text: string, maxLength: number) => {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
  };

  return (
    <Link href={`/products/${product.id}`} className="block">
      <div 
        className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden h-full flex flex-col cursor-pointer"
        onClick={handleCardClick}
      >

        <div className="relative h-64 bg-gray-100 flex items-center justify-center p-4">
          <img
            src={product.image}
            alt={product.title}
            className="max-h-full max-w-full object-contain"
          />
        </div>
        <div className="p-4 flex-1 flex flex-col">
          <span className="text-xs text-blue-600 uppercase font-semibold mb-2">
            {product.category}
          </span>
          <h3 className="text-lg font-semibold text-gray-800 mb-2 line-clamp-2">
            {truncateText(product.title, 60)}
          </h3>
          <p className="text-sm text-gray-600 mb-3 flex-1 line-clamp-3">
            {truncateText(product.description, 100)}
          </p>
          <div className="flex items-center justify-between mb-3">
            <span className="text-2xl font-bold text-gray-900">
              ${product.price}
            </span>
            {product.rating && (
              <div className="flex items-center">
                <span className="text-yellow-500 mr-1">⭐</span>
                <span className="text-sm text-gray-600">
                  {product.rating.rate} ({product.rating.count})
                </span>
              </div>
            )}
          </div>
          <div className="flex gap-2 pt-3 border-t">
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                onLike(product.id);
              }}
              className={`flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-lg transition-all ${
                product.isLiked
                  ? 'bg-red-500 text-white hover:bg-red-600'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
              aria-label={product.isLiked ? 'Unlike' : 'Like'}
            >
              <Heart
                size={18}
                className={product.isLiked ? 'fill-current' : ''}
              />
              <span className="text-sm font-medium">
                {product.isLiked ? 'Liked' : 'Like'}
              </span>
            </button>

            {onEdit && product.isCustom && (
              <button
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  onEdit(product);
                }}
                className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                aria-label="Edit product"
              >
                <Edit size={18} />
              </button>
            )}

            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                onDelete(product.id);
              }}
              className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
              aria-label="Delete product"
            >
              <Trash2 size={18} />
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
}
