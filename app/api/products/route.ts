import { NextRequest, NextResponse } from "next/server";
import { getCatalogItems, getFeaturedProducts } from "@/lib/catalog";
export async function GET(request: NextRequest) { const category=request.nextUrl.searchParams.get("category"); const featured=request.nextUrl.searchParams.get("featured"); const limit=Number(request.nextUrl.searchParams.get("limit")||5); const data=featured?await getFeaturedProducts(category||undefined,limit):await getCatalogItems(); return NextResponse.json(data); }
