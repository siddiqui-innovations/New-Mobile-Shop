// Deterministic product image resolver for Mobiles, Tablets, and Accessories
// Since Mobile Shop Inventory does not store product photos, this maps categories/brands
// to clean visual previews with a reliable inline SVG fallback.

const CATEGORY_DEFAULT_IMAGES: Record<string, string> = {
  Mobiles: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=800&q=80',
  Tablets: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=800&q=80',
  Accessories: 'https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?auto=format&fit=crop&w=800&q=80',
};

const BRAND_MOBILE_IMAGES: Record<string, string> = {
  apple: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=800&q=80',
  iphone: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=800&q=80',
  samsung: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=800&q=80',
  xiaomi: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=800&q=80',
  google: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=800&q=80',
};

export const FALLBACK_PRODUCT_SVG =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400">
      <rect width="400" height="400" fill="#f4f6f9"/>
      <rect x="130" y="65" width="140" height="270" rx="22" fill="#090d16"/>
      <rect x="140" y="85" width="120" height="225" rx="12" fill="#1e293b"/>
      <circle cx="200" cy="322" r="7" fill="#f59e0b"/>
      <text x="200" y="205" font-family="sans-serif" font-size="16" font-weight="bold" fill="#f59e0b" text-anchor="middle">UNITY MOBILES</text>
    </svg>`
  );

export const resolveProductImage = (category: string, brand: string, modelName: string): string => {
  const b = `${brand} ${modelName}`.toLowerCase();
  if (category === 'Mobiles') {
    for (const [key, url] of Object.entries(BRAND_MOBILE_IMAGES)) {
      if (b.includes(key)) return url;
    }
  }
  return CATEGORY_DEFAULT_IMAGES[category] || FALLBACK_PRODUCT_SVG;
};
