import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Link from 'next/link';
import { ShoppingBag, PlusCircle, Home } from 'lucide-react';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Product Cards - Список продуктов',
  description: 'SPA приложение для управления карточками продуктов',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru">
      <body className={inter.className}>
        <nav className="bg-white shadow-md sticky top-0 z-40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <Link href="/" className="flex items-center gap-2 text-xl font-bold text-gray-800 hover:text-blue-600 transition-colors">
                <ShoppingBag size={28} />
                <span>Product Cards</span>
              </Link>
              
              <div className="flex gap-4">
                <Link
                  href="/"
                  className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
                >
                  <Home size={20} />
                  <span className="hidden sm:inline">Главная</span>
                </Link>
                <Link
                  href="/products"
                  className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
                >
                  <ShoppingBag size={20} />
                  <span className="hidden sm:inline">Продукты</span>
                </Link>
                <Link
                  href="/create-product"
                  className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white hover:bg-blue-600 rounded-lg transition-colors"
                >
                  <PlusCircle size={20} />
                  <span className="hidden sm:inline">Создать</span>
                </Link>
              </div>
            </div>
          </div>
        </nav>
        
        <main className="min-h-screen">
          {children}
        </main>
        
        <footer className="bg-white border-t mt-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <p className="text-center text-gray-600">
              © 2025 Product Cards. Тестовое задание.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
