# Product Cards - SPA приложение для управления продуктами

Современное Single Page Application (SPA) для просмотра, создания и управления карточками продуктов.

## 🚀 Возможности

### Основные функции:
- ✅ Просмотр списка продуктов с API (FakeStore API)
- ✅ Добавление/удаление лайков
- ✅ Удаление карточек
- ✅ Фильтр "Все продукты" / "Избранное"
- ✅ Урезанный текст для одинаковой высоты карточек
- ✅ Переход на детальную страницу продукта
- ✅ Детальная страница с полной информацией
- ✅ Создание новых продуктов через форму
- ✅ Валидация формы с сообщениями об ошибках

### Бонусные функции:
- 🎉 Пагинация (12 продуктов на странице)
- 🎉 Редактирование пользовательских продуктов
- 🎉 Фильтрация по категориям
- 🎉 Поиск без кнопки (real-time)
- 🎉 Сохранение данных в localStorage через Zustand persist

## 🛠 Технологии

- **Next.js 14** - React фреймворк
- **TypeScript** - типизация
- **Zustand** - state management с persist
- **React Hook Form** - управление формами
- **Tailwind CSS** - стилизация
- **Lucide React** - иконки
- **FakeStore API** - источник данных

## 📦 Установка и запуск

### Локальный запуск:

```bash
# 1. Клонируйте репозиторий
git clone https://github.com/your-username/product-cards.git
cd product-cards

# 2. Установите зависимости
npm install

# 3. Запустите dev сервер
npm run dev

# Откройте http://localhost:3000
```

### Сборка проекта:

```bash
npm run build
npm start
```

## 🌐 Деплой на GitHub Pages

### Шаг 1: Подготовка репозитория

1. Создайте новый репозиторий на GitHub (например, `product-cards`)
2. Инициализируйте git в локальной папке проекта:

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/your-username/product-cards.git
git push -u origin main
```

### Шаг 2: Настройка next.config.js

В файле `next.config.js` уже настроена конфигурация для GitHub Pages:

```javascript
const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
  basePath: process.env.NODE_ENV === 'production' ? '/product-cards' : '',
  assetPrefix: process.env.NODE_ENV === 'production' ? '/product-cards/' : '',
}
```

**Важно**: Замените `/product-cards` на название вашего репозитория!

### Шаг 3: Автоматический деплой с GitHub Actions

Создайте файл `.github/workflows/deploy.yml`:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [ main ]

permissions:
  contents: read
  pages: write
  id-token: write

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      
      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '20'
          
      - name: Install dependencies
        run: npm ci
        
      - name: Build
        run: npm run build
        
      - name: Upload artifact
        uses: actions/upload-pages-artifact@v3
        with:
          path: ./out

  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v4
```

### Шаг 4: Настройка GitHub Pages

1. Перейдите в Settings вашего репозитория
2. Найдите раздел "Pages" в левом меню
3. В разделе "Source" выберите "GitHub Actions"
4. Сохраните изменения

### Шаг 5: Деплой

```bash
git add .
git commit -m "Add GitHub Actions workflow"
git push origin main
```

После push'а на main ветку:
- GitHub Actions автоматически соберет проект
- Задеплоит на GitHub Pages
- Ваш сайт будет доступен по адресу: `https://your-username.github.io/product-cards/`

### Ручной деплой (альтернатива)

Если не хотите использовать GitHub Actions:

```bash
# 1. Соберите проект
npm run build

# 2. Установите gh-pages
npm install -g gh-pages

# 3. Задеплойте папку out
gh-pages -d out
```

## 📁 Структура проекта

```
product-cards/
├── app/
│   ├── products/
│   │   ├── [id]/
│   │   │   └── page.tsx        # Детальная страница продукта
│   │   └── page.tsx            # Список продуктов
│   ├── create-product/
│   │   └── page.tsx            # Создание продукта
│   ├── layout.tsx              # Главный layout
│   ├── page.tsx                # Главная страница
│   └── globals.css             # Глобальные стили
├── components/
│   ├── ProductCard.tsx         # Компонент карточки
│   ├── ProductFilters.tsx      # Фильтры и поиск
│   ├── Pagination.tsx          # Пагинация
│   └── EditProductModal.tsx    # Модалка редактирования
├── store/
│   └── useProductStore.ts      # Zustand store
├── types/
│   └── product.ts              # TypeScript типы
├── next.config.js              # Конфигурация Next.js
├── tailwind.config.ts          # Конфигурация Tailwind
└── package.json
```

## 🎨 Особенности реализации

### State Management
- Используется Zustand с middleware persist
- Все данные (включая лайки и пользовательские продукты) сохраняются в localStorage
- При перезагрузке страницы состояние восстанавливается

### Фильтрация и поиск
- Real-time поиск без кнопки отправки
- Фильтр по категориям
- Фильтр избранного
- Все фильтры работают одновременно

### Пагинация
- 12 продуктов на странице
- Умная пагинация с ellipsis (...)
- Автоматический сброс на первую страницу при изменении фильтров

### Валидация форм
- React Hook Form для оптимальной производительности
- Валидация всех полей:
  - Название: 3-100 символов
  - Цена: > 0
  - Категория: 2-50 символов
  - URL изображения: валидный URL
  - Описание: 10-1000 символов

## 🔧 Troubleshooting

### Проблема: 404 при деплое на GitHub Pages

**Решение**: Убедитесь, что в `next.config.js` правильно указан `basePath` равный названию вашего репозитория.

### Проблема: Изображения не загружаются

**Решение**: В `next.config.js` должно быть `images: { unoptimized: true }`

### Проблема: GitHub Actions не запускается

**Решение**: 
1. Проверьте, что в Settings → Pages выбран source "GitHub Actions"
2. Убедитесь, что файл `.github/workflows/deploy.yml` находится в правильной директории

## 📝 Лицензия

MIT

## 👤 Автор

Создано как тестовое задание
