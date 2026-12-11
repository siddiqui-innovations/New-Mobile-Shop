import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { Product, PublicApiProduct, PublicCategory, ToastMessage } from '../types';
import { fetchPublicProducts } from '../services/api';
import { resolveProductImage } from '../utils/productImage';

interface ShopContextType {
  products: Product[];
  isLoading: boolean;
  error: string | null;
  refreshProducts: () => Promise<void>;
  categoryCounts: Record<PublicCategory, number>;

  wishlist: string[];
  toggleWishlist: (productId: string) => void;

  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;

  activeTab: string;
  setActiveTab: (tab: string) => void;

  quickViewProduct: Product | null;
  setQuickViewProduct: (product: Product | null) => void;

  toasts: ToastMessage[];
  addToast: (title: string, message: string, type?: ToastMessage['type']) => void;
  removeToast: (id: string) => void;

  isMobileMenuOpen: boolean;
  setIsMobileMenuOpen: (open: boolean) => void;

  filteredProducts: Product[];
}

const ShopContext = createContext<ShopContextType | undefined>(undefined);

const mapApiProductToUi = (item: PublicApiProduct): Product => {
  const statusLabel = item.status ? ` • ${item.status}` : '';
  const specs: string[] = [
    `Condition: ${item.condition}`,
    `Category: ${item.category}`,
    `Availability: ${item.stockQuantity} ${item.stockQuantity === 1 ? 'unit' : 'units'} in stock`,
  ];
  if (item.status) {
    specs.push(`Approval / Status: ${item.status}`);
  }

  return {
    id: item.id,
    name: item.name,
    subtitle: `${item.brand} • ${item.condition}${statusLabel}`,
    brand: item.brand,
    category: item.category,
    condition: item.condition,
    status: item.status,
    price: item.price,
    stockQuantity: item.stockQuantity,
    inStock: item.inStock,
    image: resolveProductImage(item.category, item.brand, item.name),
    updatedAt: item.updatedAt,
    specs,
    description: `${item.brand} ${item.name} (${item.condition}${statusLabel}) available at Unity Mobiles, Shop #14, Rehma Center, Kachery Road, Multan.`,
  };
};

export const ShopProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [categoryCounts, setCategoryCounts] = useState<Record<PublicCategory, number>>({
    Mobiles: 0,
    Tablets: 0,
    Accessories: 0,
  });
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const [wishlist, setWishlist] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('All Categories');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeTab, setActiveTab] = useState<string>('All');
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const addToast = useCallback(
    (title: string, message: string, type: ToastMessage['type'] = 'info') => {
      const id = Date.now().toString();
      setToasts((prev) => [...prev, { id, title, message, type }]);
      setTimeout(() => {
        removeToast(id);
      }, 4000);
    },
    [removeToast]
  );

  const refreshProducts = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await fetchPublicProducts();
      setProducts(res.data.map(mapApiProductToUi));
      if (res.categories) {
        setCategoryCounts(res.categories);
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unable to load inventory.';
      setError(msg);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshProducts();
  }, [refreshProducts]);

  const toggleWishlist = (productId: string) => {
    const product = products.find((p) => p.id === productId);
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      if (exists) {
        addToast('Removed from Saved', `${product?.name || 'Item'} removed from saved items.`, 'wishlist');
        return prev.filter((id) => id !== productId);
      }
      addToast('Saved Item', `${product?.name || 'Item'} added to saved items.`, 'wishlist');
      return [...prev, productId];
    });
  };

  const filteredProducts = products.filter((product) => {
    if (activeTab === 'New' && product.condition !== 'New') return false;
    if (activeTab === 'Used' && product.condition !== 'Used') return false;

    if (
      selectedCategory !== 'All Categories' &&
      product.category.toLowerCase() !== selectedCategory.toLowerCase()
    ) {
      return false;
    }

    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      const matchName = product.name.toLowerCase().includes(q);
      const matchBrand = product.brand.toLowerCase().includes(q);
      const matchCategory = product.category.toLowerCase().includes(q);
      const matchCondition = product.condition.toLowerCase().includes(q);
      const matchStatus = product.status.toLowerCase().includes(q);
      if (!matchName && !matchBrand && !matchCategory && !matchCondition && !matchStatus) {
        return false;
      }
    }

    return true;
  });

  return (
    <ShopContext.Provider
      value={{
        products,
        isLoading,
        error,
        refreshProducts,
        categoryCounts,
        wishlist,
        toggleWishlist,
        selectedCategory,
        setSelectedCategory,
        searchQuery,
        setSearchQuery,
        activeTab,
        setActiveTab,
        quickViewProduct,
        setQuickViewProduct,
        toasts,
        addToast,
        removeToast,
        isMobileMenuOpen,
        setIsMobileMenuOpen,
        filteredProducts,
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};

export const useShop = () => {
  const context = useContext(ShopContext);
  if (!context) {
    throw new Error('useShop must be used within a ShopProvider');
  }
  return context;
};
