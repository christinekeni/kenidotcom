// pages/Home.tsx
import { useState, useEffect } from "react";
import { Hero } from "../app/components/sections/Hero";
import { Music } from "../app/components/sections/Music";
import { Videos } from "../app/components/sections/Videos";
import { Gallery } from "../app/components/sections/Gallery";
import { About } from "../app/components/sections/About";
import { Booking } from "../app/components/sections/Booking";
import { PromoPopup } from "../app/components/PromoPopUp";

export function Home() {
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      const hasSeenPopup = sessionStorage.getItem('seenPromoPopUp');
      if (!hasSeenPopup) {
        setShowPopup(true);
      }
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  const handleClosePopup = () => {
    setShowPopup(false);
    sessionStorage.setItem('seenPromoPopUp', 'true');
  };

  return (
    <>
      <Hero />
      <Music />
      <Videos />
      <Gallery />
      <About />
      <Booking />
      
      <PromoPopup 
        isOpen={showPopup} 
        onClose={handleClosePopup}
        songTitle="One More Chance"
        releaseDate="July 17th"
        preSaveLink="https://tr.ee/hN9MwjKVi7"
        spotifyLink="https://open.spotify.com/artist/21LJ42jv6U2xp8xLROCAME?si=GesYVlq3RmOysDFqHUUt0w"
        appleMusicLink="https://music.apple.com/us/artist/keni/1871144365"
        youtubeLink="https://youtube.com/ChristineKeni"
        instagramLink="https://instagram.com/ChristineKeni"
        tiktokLink="https://tiktok.com/@ChristineKeni"
      />
    </>
  );
}