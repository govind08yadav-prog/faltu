import { Coupon, Product, Category } from "@/lib/types";

const image = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=85`;
const rows: [string, Category, number, string, string, string, string][] = [
 ["Cloud Nine Oversized Hoodie","Fashion",4999,"photo-1556821840-3a63f95609a7","Soft, heavyweight everyday layer.","It makes even a coffee run feel intentional.","Studio Edit"],
 ["Midnight Tailored Blazer","Fashion",12990,"photo-1591047139829-d91aecb6caea","A sharp relaxed-fit blazer.","A power move with trainers or heels.","Studio Edit"],
 ["Silver Halo Tote","Fashion",8490,"photo-1584917865442-de89df76afd3","Statement carry-all with room for life.","Because a great bag changes an ordinary outfit.","Maison Row"],
 ["Air Sprint 01","Sneakers",8999,"photo-1542291026-7eec264c27ff","Responsive everyday running sneaker.","Bright, bouncy, and impossible to ignore.","Streetline"],
 ["Canvas Court High","Sneakers",6799,"photo-1525966222134-fcfa99b8ae77","Classic high-top with a fresh profile.","The kind of sneaker that goes with everything.","Streetline"],
 ["Orbit Runner","Sneakers",14999,"photo-1552346154-21d32810aba3","Technical runner built for city miles.","Looks fast standing still.","Run Lab"],
 ["MacBook Pro 14\"","Electronics",199900,"photo-1517336714731-489689fd1ca8","A pro laptop for ambitious creative plans.","For the side project you will absolutely launch soon.","Apple Store"],
 ["Mirrorless Creator Kit","Electronics",124990,"photo-1516035069371-29a1b244cc32","Compact camera kit for crisp stories.","Your camera roll deserves a promotion.","Camera House"],
 ["Noise-Cancel Headphones","Electronics",29990,"photo-1505740420928-5e560c06d30e","Immersive sound, calm commute.","Turns public transport into a music video.","Sound Dept."],
 ["PlayBox Neo","Gaming",54990,"photo-1606813907291-d86efa9b94db","Next-gen console for late-night sessions.","A tiny portal to your weekend.","Game Grid"],
 ["RGB Mechanical Keyboard","Gaming",12999,"photo-1587829741301-dc798b83add3","Clicky keys with custom glow.","Every email deserves dramatic lighting.","Game Grid"],
 ["Arcade Controller","Gaming",15999,"photo-1550745165-9bc0b252726f","Tournament-style control pad.","For when thumbs alone are not enough.","Game Grid"],
 ["Glow Serum Duo","Beauty",4990,"photo-1620916566398-39f1143ab7be","Two-step glow ritual.","A little shine is a personality trait.","Beauty Lab"],
 ["Velvet Lip Set","Beauty",3290,"photo-1586495777744-4413f21062fa","Six rich, wearable shades.","One for every version of your plans.","Beauty Lab"],
 ["Airwrap Styling Set","Beauty",45900,"photo-1522337360788-8b13dee7a37e","Multi-tool styling for at-home drama.","Salon energy, bedroom mirror.","Gloss & Co."],
 ["Sculptural Lounge Chair","Home",78990,"photo-1555041469-a586c61ea9bc","A conversation-starting reading chair.","Makes any corner look expensive.","Home Form"],
 ["Sunset Table Lamp","Home",8990,"photo-1507473885765-e6ed057f782c","Warm ambient lighting with character.","The fastest way to improve a room mood.","Home Form"],
 ["Linen Cloud Bedding","Home",11990,"photo-1505693416388-ac5ce068fe85","Breathable, rumpled luxury bedding.","Weekend naps, professionally upgraded.","Home Form"],
 ["Gold Link Watch","Luxury",189900,"photo-1524805444758-089113d48a6d","Polished statement timepiece.","Because checking the time can be glamorous.","The Watch Room"],
 ["Leather Weekender","Luxury",74990,"photo-1553062407-98eeb64c6a62","Hand-finished travel companion.","Makes a two-day trip feel cinematic.","Atelier Voyage"],
 ["Eau de Nuit","Luxury",15990,"photo-1541643600914-78b084683601","Warm, magnetic evening fragrance.","A quiet flex in a beautiful bottle.","Scent House"],
 ["Pocket Cinema Projector","Gadgets",24990,"photo-1542744094-3a31f272c490","Big-screen magic from a tiny box.","Every blank wall is now a theatre.","Gizmo Club"],
 ["Smart Vinyl Turntable","Gadgets",34990,"photo-1461360228754-6e81c478b882","Classic spins, modern connection.","For playlists with ceremony.","Gizmo Club"],
 ["Mini Drone Explorer","Gadgets",39990,"photo-1473968512647-3e447244af8f","Foldable aerial camera for new angles.","Your holiday photos just got a plot twist.","Gizmo Club"],
 ["Chrome Frame Sunglasses","Fashion",10990,"photo-1511499767150-a48a237f0083","Sleek frames with main-character energy.","Instantly makes sunlight feel curated.","Maison Row"],
 ["Retro Court Low","Sneakers",7499,"photo-1551107696-a4b0c5a0d9a2","Low-profile leather court sneaker.","Quietly cool from every angle.","Streetline"],
 ["UltraWide Display","Electronics",84990,"photo-1527443224154-c4a3942d3acf","Expansive desk canvas for big ideas.","More tabs, fewer compromises.","Screen Society"],
 ["Handheld Game Console","Gaming",34990,"photo-1592840496694-26d035b52b48","Console-quality adventures anywhere.","Commutes become side quests.","Game Grid"],
 ["Rose Quartz Roller","Beauty",1990,"photo-1570172619644-dfd03ed5d881","Cooling facial massage tool.","A tiny ritual with big spa energy.","Beauty Lab"],
 ["Espresso Machine","Home",64990,"photo-1495474472287-4d71bcdd2085","Barista-style coffee at home.","For treating Tuesday like Saturday.","Brew Bureau"],
 ["Diamond Star Earrings","Luxury",229900,"photo-1535632066927-ab7c9ab60908","Light-catching everyday diamonds.","They are subtle, if subtle means sparkling.","The Jewel Box"],
 ["Smart Ring","Gadgets",29990,"photo-1605100804763-247f67b3557e","Sleek wellness tracking without a screen.","Health data, but make it jewellery.","Gizmo Club"]
];
export const products: Product[] = rows.map(([name, category, price, photo, description, why, merchant], i) => ({ id: `p${i+1}`, name, category, price, image: image(photo), description, why, merchant, merchantUrl: "https://example.com", affiliateUrl: "", couponCode: i % 6 === 0 ? "FALTU-DEMO" : undefined, isAffiliate: false, isFeatured: i < 8, addedAt: 32-i }));
export const categories: Category[] = ["Fashion","Sneakers","Electronics","Gaming","Beauty","Home","Luxury","Gadgets"];
export const coupons: Coupon[] = [{ id:"c1", title:"₹500 OFF — Faltu Lucky Coupon", code:"FALTU500", note:"Mock/demo coupon — not a merchant offer." }, { id:"c2", title:"10% OFF — Today's Drop", code:"DROP10", note:"Mock/demo coupon — partnership pending." }, { id:"c3", title:"₹1,000 OFF — Lucky Faltu User", code:"LUCKY1000", note:"Mock/demo coupon — for MVP display only." }];
