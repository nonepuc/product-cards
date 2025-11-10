'use client';

import Link from 'next/link';
import { ShoppingBag, Heart, PlusCircle, Search } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold text-gray-900 mb-4">
          Добро пожаловать в Product Cards
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Управляйте своими продуктами легко и удобно. Просматривайте, создавайте, редактируйте и добавляйте в избранное.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8 mb-12">
        <Link href="/products" className="group">
          <div className="bg-white rounded-lg shadow-md p-8 hover:shadow-xl transition-all transform hover:-translate-y-1">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4 group-hover:bg-blue-200 transition-colors">
              <ShoppingBag className="text-blue-600" size={32} />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Просмотр продуктов</h3>
            <p className="text-gray-600">
              Просматривайте полный каталог продуктов с фильтрацией и поиском
            </p>
          </div>
        </Link>

        <Link href="/create-product" className="group">
          <div className="bg-white rounded-lg shadow-md p-8 hover:shadow-xl transition-all transform hover:-translate-y-1">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4 group-hover:bg-green-200 transition-colors">
              <PlusCircle className="text-green-600" size={32} />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Создать продукт</h3>
            <p className="text-gray-600">
              Добавьте новый продукт с помощью простой формы
            </p>
          </div>
        </Link>

        <div className="group cursor-default">
          <div className="bg-white rounded-lg shadow-md p-8">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-4">
              <Heart className="text-red-600" size={32} />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Избранное</h3>
            <p className="text-gray-600">
              Сохраняйте понравившиеся продукты и получайте к ним быстрый доступ
            </p>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg shadow-xl p-8 text-white text-center">
        <h2 className="text-3xl font-bold mb-4">Возможности приложения</h2>
        <div className="grid md:grid-cols-4 gap-6 mt-8">
          <div>
            <Search className="mx-auto mb-2" size={32} />
            <h4 className="font-semibold mb-1">Поиск</h4>
            <p className="text-sm opacity-90">Мгновенный поиск по названию</p>
          </div>
          <div>
            <Heart className="mx-auto mb-2" size={32} />
            <h4 className="font-semibold mb-1">Лайки</h4>
            <p className="text-sm opacity-90">Добавляйте в избранное</p>
          </div>
          <div>
            <ShoppingBag className="mx-auto mb-2" size={32} />
            <h4 className="font-semibold mb-1">Фильтры</h4>
            <p className="text-sm opacity-90">Фильтрация по категориям</p>
          </div>
          <div>
            <PlusCircle className="mx-auto mb-2" size={32} />
            <h4 className="font-semibold mb-1">Создание</h4>
            <p className="text-sm opacity-90">Добавляйте свои продукты</p>
          </div>
        </div>
      </div>

      <div className="mt-12 text-center">
        <Link
          href="/products"
          className="inline-flex items-center gap-2 px-8 py-4 bg-blue-500 text-white text-lg font-semibold rounded-lg hover:bg-blue-600 transition-colors shadow-lg hover:shadow-xl"
        >
          <ShoppingBag size={24} />
          Перейти к продуктам
        </Link>
      </div>
    </div>
  );
}
