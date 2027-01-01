import type { CatalogItem, Business } from "@/lib/types";
// Illustrative photographs for the demo catalog. Real products use their own photos.
const photos: Record<string,string[]> = {
  "Cosmética":["1608248543803-ba4f8c70ae0b","1556228720-195a672e8a03","1608571423902-eed4a5ad8108","1556229010-6c3f2c9ca5f8","1601049541289-9b1b7bbbfe19"],
  "Electrónica":["1505740420928-5e560c06d30e","1583863788434-e58a36330cf0","1601597111158-2fceff292cdc","1609091839311-d5365f9ff1c5","1527814050087-3793815479db"],
  "Ropa":["1525507119028-ed4c629a60a3","1542291026-7eec264c27ff","1483985988355-763728e1935b"],
  "Ferretería":["1530124566582-a618bc2615dc","1504148455328-c376907d081c"],
  "Supermercado":["1542838132-92c53300491e","1543168256-418811576931"],
  "Salud":["1587854692152-cbe660dbde88"]
};
export function productImage(item:CatalogItem, shop:Business, index=0) {
  if(item.image || item.images?.[0]) return item.image || item.images![0];
  const list=photos[shop.category];
  return list ? `https://images.unsplash.com/photo-${list[index%list.length]}?w=700&q=80` : shop.cover;
}
export function productPrice(item:CatalogItem, currency:string) {
  const xaf=item.prices?.XAF ?? item.price ?? 0;
  if(currency==="EUR") return item.prices?.EUR ?? xaf/655.957;
  if(currency==="USD") return item.prices?.USD ?? xaf/600;
  return xaf;
}
