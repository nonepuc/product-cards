import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Product, ProductFormData } from '@/types/product';

interface ProductStore {
  products: Product[];
  loading: boolean;
  error: string | null;
  
  setProducts: (products: Product[]) => void;
  addProduct: (product: ProductFormData) => void;
  updateProduct: (id: number, product: Partial<Product>) => void;
  deleteProduct: (id: number) => void;
  toggleLike: (id: number) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  fetchProducts: () => Promise<void>;
}

export const useProductStore = create<ProductStore>()(
  persist(
    (set, get) => ({
      products: [],
      loading: false,
      error: null,

      setProducts: (products) => set({ products }),

      addProduct: (productData) => {
        const newProduct: Product = {
          id: Date.now(),
          ...productData,
          rating: {
            rate: 0,
            count: 0,
          },
          isLiked: false,
          isCustom: true,
        };
        set((state) => ({ products: [newProduct, ...state.products] }));
      },

      updateProduct: (id, updatedProduct) => {
        set((state) => ({
          products: state.products.map((product) =>
            product.id === id ? { ...product, ...updatedProduct } : product
          ),
        }));
      },

      deleteProduct: (id) => {
        set((state) => ({
          products: state.products.filter((product) => product.id !== id),
        }));
      },

      toggleLike: (id) => {
        set((state) => ({
          products: state.products.map((product) =>
            product.id === id
              ? { ...product, isLiked: !product.isLiked }
              : product
          ),
        }));
      },

      setLoading: (loading) => set({ loading }),

      setError: (error) => set({ error }),

      fetchProducts: async () => {
        const { setLoading, setError, setProducts, products } = get();
        
        if (products.length > 0) return;

        setLoading(true);
        setError(null);

        try {
          const response = await fetch('https://fakestoreapi.com/products');
          if (!response.ok) {
            throw new Error('Failed to fetch products');
          }
          const data = await response.json();
          setProducts(data.map((p: Product) => ({ ...p, isLiked: false })));
        } catch (error) {
          setError(error instanceof Error ? error.message : 'An error occurred');
        } finally {
          setLoading(false);
        }
      },
    }),
    {
      name: 'product-storage',
    }
  )
);
