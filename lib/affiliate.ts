import { Product } from "./types";
export const getProductOutboundUrl = (product: Product) => product.affiliateUrl || product.merchantUrl;
