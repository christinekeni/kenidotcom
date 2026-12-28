// app/App.tsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";
import { Layout } from "./components/layout/Layout";
import { Home } from "./../pages/Home";
import { MusicPage } from "./../pages/MusicPage";
import { VideosPage } from "./../pages/VideosPage";
import { GalleryPage } from "./../pages/GalleryPage";
import { AboutPage } from "./../pages/AboutPage";
import { BookingPage } from "./../pages/BookingPage";
import { PromoPage } from "./../pages/PromoPage";
import { PromoPopup } from "./components/PromoPopUp";
import "../styles/fonts.css";

export default function App() {
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    // Show popup after 3 seconds, but only once per session
    const timer = setTimeout(() => {
      const hasSeenPopup = sessionStorage.getItem('seenPromoPopup');
      if (!hasSeenPopup) {
        setShowPopup(true);
      }
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  const handleClosePopup = () => {
    setShowPopup(false);
    sessionStorage.setItem('seenPromoPopup', 'true');
  };

  return (
    <div className="photo-grain">
      {/* Global SVG wobble filter for hand-drawn scribble elements */}
      <svg className="scribble-wobble-svg" aria-hidden="true" focusable="false">
        <filter id="scribble-wobble">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.02"
            numOctaves="3"
            result="noise"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="noise"
            scale="2"
          />
        </filter>
      </svg>

      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="music" element={<MusicPage />} />
            <Route path="videos" element={<VideosPage />} />
            <Route path="gallery" element={<GalleryPage />} />
            <Route path="about" element={<AboutPage />} />
            <Route path="booking" element={<BookingPage />} />
          </Route>
          {/* Promo page without Layout for full-screen experience */}
          <Route path="ushago" element={<PromoPage />} />
        </Routes>
      </BrowserRouter>

      <PromoPopup
        isOpen={showPopup}
        onClose={handleClosePopup}
        spotifyLink="https://open.spotify.com/artist/21LJ42jv6U2xp8xLROCAME?si=GesYVlq3RmOysDFqHUUt0w"
        appleMusicLink="https://music.apple.com/us/artist/keni/1871144365"
        youtubeLink="https://youtube.com/ChristineKeni"
        instagramLink="https://instagram.com/ChristineKeni"
        tiktokLink="https://tiktok.com/@ChristineKeni"
      />
    </div>
  );
}