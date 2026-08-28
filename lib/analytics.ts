export type EventName = "product_view" | "add_to_faltu_cart" | "real_price_click" | "share_faltu_score" | "coupon_view";
export function trackEvent(event: EventName, id?: string) { console.info("[Faltu analytics]", event, id ?? ""); }
