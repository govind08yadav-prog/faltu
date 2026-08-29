import { FaltuItem } from "./types";

const AMAZON_ASSOCIATE_ID = "faltu21-21";
const getAmazonAffiliateUrl = (asin: string) => `https://www.amazon.in/dp/${asin}?tag=${AMAZON_ASSOCIATE_ID}`;

/** Central outbound-link policy: affiliates first, then legitimate direct URLs. */
export const getOutboundUrl = (item: FaltuItem) => item.affiliateUrl || (item.provider === "Amazon" && item.externalProductId ? getAmazonAffiliateUrl(item.externalProductId) : item.realUrl || null);
/** Backward-compatible alias for existing item-card consumers. */
export const getProductOutboundUrl = getOutboundUrl;
