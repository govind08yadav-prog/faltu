import { createClient } from "@supabase/supabase-js";
import { loadEnvConfig } from "@next/env";
import { items } from "../data/products";

async function main() {
  loadEnvConfig(process.cwd());
  const url=process.env.NEXT_PUBLIC_SUPABASE_URL; const key=process.env.SUPABASE_SERVICE_ROLE_KEY;
  if(!url||!key) throw new Error("Set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY before seeding.");
  const client=createClient(url,key,{auth:{persistSession:false}});
  const rows=items.map(item=>({id:item.id,name:item.name,description:item.description,category:item.category,category_group:item.group,subcategory:item.subcategory,item_type:item.type,price:item.price,currency:"INR",image_url:item.image,merchant:item.provider,product_url:item.realUrl||null,affiliate_url:item.affiliateUrl||null,external_product_id:item.externalProductId||null,is_real:!!item.isReal,is_active:true,image_verified:!!item.imageVerified,popularity_score:item.isFeatured?100:0,trend_score:item.isFeatured?100:0,price_tier:item.price>100000?"luxury":item.price>20000?"premium":"everyday",tags:item.tags,is_featured:!!item.isFeatured,added_at:item.addedAt}));
  const {error}=await client.from("products").upsert(rows,{onConflict:"id"});
  if(error) throw error;
  console.log(`Seeded ${rows.length} products.`);
}

main().catch((error) => { console.error(error); process.exit(1); });
