'use client';

import { useEffect, useState } from 'react';
import { useProductStore } from '@/store/useProductStore';
import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft, Heart, Trash2, Edit } from 'lucide-react';
import Link from 'next/link';
import EditProductModal from '@/components/EditProductModal';
import { Product } from '@/types/product';

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { products, toggleLike, deleteProduct, updateProduct, fetchProducts } = useProductStore();
  const [product, setProduct] = useState<Product | null>(null);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  const productId = Number(params.id);

  useEffect(() => {
    if (products.length === 0) {
      fetchProducts();
    }
  }, [products.length, fetchProducts]);

  useEffect(() => {
    const foundProduct = products.find(p => p.id === productId);
    setProduct(foundProduct || null);
  }, [products, productId]);

  const handleDelete = () => {
    if (confirm('Вы уверены, что хотите удалить этот продукт?')) {
      deleteProduct(productId);
      router.push('/products');
    }
  };

  const handleSaveEdit = (id: number, data: Partial<Product>) => {
    updateProduct(id, data);
    setEditingProduct(null);
    // Обновляем локальное состояние
    if (product) {
      setProduct({ ...product, ...data });
    }
  };

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Продукт не найден</h1>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700"
          >
            <ArrowLeft size={20} />
            Вернуться к списку продуктов
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link
        href="/products"
        className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-6 transition-colors"
      >
        <ArrowLeft size={20} />
        Назад к списку продуктов
      </Link>

      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <div className="grid md:grid-cols-2 gap-8 p-8">
          {/* Image Section */}
          <div className="flex items-center justify-center bg-gray-50 rounded-lg p-8">
            <img
              src={product.image}
              alt={product.title}
              className="max-h-96 max-w-full object-contain"
            />
          </div>
          <div className="flex flex-col">
            <span className="text-sm text-blue-600 uppercase font-semibold mb-2">
              {product.category}
            </span>

            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              {product.title}
            </h1>

            <div className="flex items-center gap-4 mb-6">
              <span className="text-4xl font-bold text-gray-900">
                ${product.price.toFixed(2)}
              </span>
              {product.rating && (
                <div className="flex items-center gap-1">
                  <span className="text-yellow-500 text-2xl">⭐</span>
                  <span className="text-lg text-gray-700 font-medium">
                    {product.rating.rate}
                  </span>
                  <span className="text-gray-500">
                    ({product.rating.count} отзывов)
                  </span>
                </div>
              )}
            </div>

            <div className="mb-6 flex-1">
              <h2 className="text-xl font-semibold text-gray-900 mb-3">Описание</h2>
              <p className="text-gray-700 leading-relaxed">{product.description}</p>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => toggleLike(product.id)}
                className={`flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-medium transition-all ${
                  product.isLiked
                    ? 'bg-red-500 text-white hover:bg-red-600'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <Heart
                  size={20}
                  className={product.isLiked ? 'fill-current' : ''}
                />
                {product.isLiked ? 'В избранном' : 'Добавить в избранное'}
              </button>

              {product.isCustom && (
                <button
                  onClick={() => setEditingProduct(product)}
                  className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors font-medium flex items-center gap-2"
                >
                  <Edit size={20} />
                  Редактировать
                </button>
              )}

              <button
                onClick={handleDelete}
                className="px-6 py-3 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors font-medium flex items-center gap-2"
              >
                <Trash2 size={20} />
                Удалить
              </button>
            </div>
          </div>
        </div>

        {product.isCustom && (
          <div className="bg-blue-50 border-t px-8 py-4">
            <p className="text-sm text-blue-700">
              ℹ️ Это пользовательский продукт. Вы можете редактировать его данные.
            </p>
          </div>
        )}
      </div>

      {editingProduct && (
        <EditProductModal
          product={editingProduct}
          onClose={() => setEditingProduct(null)}
          onSave={handleSaveEdit}
        />
      )}
    </div>
  );
}
