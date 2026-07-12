import { Promo } from "../app/components/sections/Promo";

export function PromoPage() {
  // You can customize the promo data here for each release
  return (
    <Promo 
      releaseDate="2026-07-20T00:00:00"
      songTitle="One More Chance"
      artistName="Keni"
      description="A song you need to send to your ex"
      preSaveLink="https://tr.ee/hN9MwjKVi7"
      teaserLink="#"
      
    />
  );
}