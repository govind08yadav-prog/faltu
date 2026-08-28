export type Category = "Fashion" | "Sneakers" | "Electronics" | "Gaming" | "Beauty" | "Home" | "Luxury" | "Gadgets";
export type Product = { id: string; name: string; category: Category; price: number; image: string; description: string; why: string; merchant: string; merchantUrl: string; affiliateUrl: string; couponCode?: string; isAffiliate: boolean; isFeatured: boolean; addedAt: number };
export type Coupon = { id: string; title: string; code: string; note: string };
