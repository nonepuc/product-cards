'use client';

import { useForm } from 'react-hook-form';
import { useProductStore } from '@/store/useProductStore';
import { ProductFormData } from '@/types/product';
import { useRouter } from 'next/navigation';
import { ArrowLeft, CheckCircle } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

export default function CreateProductPage() {
  const router = useRouter();
  const { addProduct } = useProductStore();
  const [showSuccess, setShowSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ProductFormData>();

  const onSubmit = (data: ProductFormData) => {
    addProduct(data);
    setShowSuccess(true);
    
    setTimeout(() => {
      setShowSuccess(false);
      reset();
      router.push('/products');
    }, 1500);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link
        href="/products"
        className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-6 transition-colors"
      >
        <ArrowLeft size={20} />
        Назад к продуктам
      </Link>

      <div className="bg-white rounded-lg shadow-lg p-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Создать новый продукт</h1>
        <p className="text-gray-600 mb-8">
          Заполните все поля формы для создания нового продукта
        </p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div>
            <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
              Название продукта <span className="text-red-500">*</span>
            </label>
            <input
              id="title"
              type="text"
              placeholder="Например: MacBook Pro 16"
              {...register('title', {
                required: 'Название обязательно для заполнения',
                minLength: {
                  value: 3,
                  message: 'Название должно содержать минимум 3 символа',
                },
                maxLength: {
                  value: 100,
                  message: 'Название не должно превышать 100 символов',
                },
              })}
              className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all ${
                errors.title ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            {errors.title && (
              <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                <span>⚠️</span> {errors.title.message}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="price" className="block text-sm font-medium text-gray-700 mb-2">
              Цена (USD) <span className="text-red-500">*</span>
            </label>
            <input
              id="price"
              type="number"
              step="0.01"
              placeholder="99.99"
              {...register('price', {
                required: 'Цена обязательна для заполнения',
                min: {
                  value: 0.01,
                  message: 'Цена должна быть больше 0',
                },
                max: {
                  value: 999999,
                  message: 'Цена слишком высокая',
                },
              })}
              className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all ${
                errors.price ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            {errors.price && (
              <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                <span>⚠️</span> {errors.price.message}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-2">
              Категория <span className="text-red-500">*</span>
            </label>
            <input
              id="category"
              type="text"
              placeholder="Например: electronics"
              {...register('category', {
                required: 'Категория обязательна для заполнения',
                minLength: {
                  value: 2,
                  message: 'Категория должна содержать минимум 2 символа',
                },
                maxLength: {
                  value: 50,
                  message: 'Категория не должна превышать 50 символов',
                },
              })}
              className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all ${
                errors.category ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            {errors.category && (
              <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                <span>⚠️</span> {errors.category.message}
              </p>
            )}
            <p className="text-sm text-gray-500 mt-1">
              Используйте существующие категории: electronics, jewelery, men's clothing, women's clothing
            </p>
          </div>

          <div>
            <label htmlFor="image" className="block text-sm font-medium text-gray-700 mb-2">
              URL изображения <span className="text-red-500">*</span>
            </label>
            <input
              id="image"
              type="url"
              placeholder="https://example.com/image.jpg"
              {...register('image', {
                required: 'URL изображения обязателен',
                pattern: {
                  value: /^https?:\/\/.+\..+/,
                  message: 'Введите корректный URL (должен начинаться с http:// или https://)',
                },
              })}
              className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all ${
                errors.image ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            {errors.image && (
              <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                <span>⚠️</span> {errors.image.message}
              </p>
            )}
            <p className="text-sm text-gray-500 mt-1">
              Укажите прямую ссылку на изображение продукта
            </p>
          </div>

          <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
              Описание <span className="text-red-500">*</span>
            </label>
            <textarea
              id="description"
              rows={6}
              placeholder="Подробное описание продукта..."
              {...register('description', {
                required: 'Описание обязательно для заполнения',
                minLength: {
                  value: 10,
                  message: 'Описание должно содержать минимум 10 символов',
                },
                maxLength: {
                  value: 1000,
                  message: 'Описание не должно превышать 1000 символов',
                },
              })}
              className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all resize-none ${
                errors.description ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            {errors.description && (
              <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                <span>⚠️</span> {errors.description.message}
              </p>
            )}
          </div>

          <div className="flex gap-4 pt-4">
            <Link
              href="/products"
              className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium text-center"
            >
              Отмена
            </Link>
            <button
              type="submit"
              className="flex-1 px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors font-medium shadow-lg hover:shadow-xl"
            >
              Создать продукт
            </button>
          </div>
        </form>
      </div>

      {showSuccess && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-8 shadow-2xl text-center animate-bounce">
            <CheckCircle className="text-green-500 mx-auto mb-4" size={64} />
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Успешно!</h2>
            <p className="text-gray-600">Продукт был создан</p>
          </div>
        </div>
      )}
    </div>
  );
}
