import { motion } from "motion/react";
import { 
  Play, 
  Heart
} from "lucide-react";
import { 
  SiSpotify, 
  SiApplemusic, 
  SiYoutube, 
  SiInstagram, 
  SiTiktok 
} from "react-icons/si";
import { useEffect, useState } from "react";
import { Navbar } from "../layout/Navbar";
import { Footer } from "../layout/Footer";

// Import your cover art - adjust the path as needed
import coverArt from "../../../assets/onemorechance/onemorechanceCOVER.png";

interface PromoProps {
  releaseDate?: string;
  songTitle?: string;
  artistName?: string;
  description?: string;
  preSaveLink?: string;
  teaserLink?: string;
  coverImage?: string;
  // Social links
  spotifyLink?: string;
  appleMusicLink?: string;
  youtubeLink?: string;
  instagramLink?: string;
  tiktokLink?: string;
}

export function Promo({ 
  releaseDate = '2026-07-17T00:00:00',
  songTitle = 'One More Chance',
  artistName = 'Keni',
  description = 'A song you need to send to your ex',
  preSaveLink = 'https://tr.ee/hN9MwjKVi7',
  teaserLink = '#',
  coverImage = coverArt,
  spotifyLink = 'https://open.spotify.com/artist/21LJ42jv6U2xp8xLROCAME?si=GesYVlq3RmOysDFqHUUt0w',
  appleMusicLink = 'https://music.apple.com/us/artist/keni/1871144365',
  youtubeLink = 'https://youtube.com/ChrstineKeni',
  instagramLink = 'https://instagram.com/ChristineKeni',
  tiktokLink = 'https://tiktok.com/@ChristineKeni'
}: PromoProps) {
  const [countdown, setCountdown] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  
  const releaseDateObj = new Date(releaseDate).getTime();

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = releaseDateObj - now;
      
      if (distance > 0) {
        setCountdown({
          days: Math.floor(distance / (1000 * 60 * 60 * 24)),
          hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((distance % (1000 * 60)) / 1000)
        });
      }
    }, 1000);
    
    return () => clearInterval(timer);
  }, [releaseDateObj]);

  // Social platform links with their icons and colors
  const socialPlatforms = [
    { 
      icon: SiSpotify, 
      label: 'Spotify', 
      color: '#1DB954',
      link: spotifyLink
    },
    { 
      icon: SiApplemusic, 
      label: 'Apple Music', 
      color: '#FA233B',
      link: appleMusicLink
    },
    { 
      icon: SiYoutube, 
      label: 'YouTube', 
      color: '#FF0000',
      link: youtubeLink
    },
    { 
      icon: SiInstagram, 
      label: 'Instagram', 
      color: '#E4405F',
      link: instagramLink
    },
    { 
      icon: SiTiktok, 
      label: 'TikTok', 
      color: '#000000',
      link: tiktokLink
    },
  ];

  return (
    <>
      {/* Navbar */}
      <Navbar />
      
      {/* Main Content */}
      <section className="min-h-screen py-32 px-6 bg-gradient-to-b from-background via-background to-primary/5 relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />
        </div>

        <div className="max-w-4xl mx-auto relative z-10">
          {/* Hero Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-8"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="inline-block px-4 py-2 bg-primary/10 rounded-full text-primary text-sm font-medium tracking-widest uppercase font-sans mb-6"
            >
              New Release
            </motion.div>
            
            <h1 className="font-serif text-6xl md:text-8xl font-bold text-foreground mb-4 tracking-tight">
              {songTitle.split(' ').map((word, i, arr) => 
                i === arr.length - 1 ? (
                  <span key={i} className="text-primary">{word}</span>
                ) : (
                  <span key={i}>{word} </span>
                )
              )}
            </h1>
            
            <p className="text-xl md:text-2xl text-foreground/70 font-sans max-w-2xl mx-auto">
              {description}
            </p>
          </motion.div>

          {/* Cover Art */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="flex justify-center mb-12"
          >
            <div className="relative group">
              {/* Glow effect */}
              <div className="absolute -inset-4 bg-primary/20 rounded-2xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              {/* Cover image */}
              <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-2xl overflow-hidden shadow-2xl border-2 border-border group-hover:border-primary transition-all duration-300 group-hover:scale-105">
                <img
                  src={coverImage}
                  alt={`${songTitle} - Cover Art`}
                  className="w-full h-full object-cover"
                />
                
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                {/* Play button overlay on hover */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-16 h-16 bg-primary/90 rounded-full flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300">
                    <Play size={28} className="text-primary-foreground ml-1" />
                  </div>
                </div>
              </div>
              
              {/* Subtle label */}
              <p className="text-center text-xs text-foreground/40 font-sans mt-3 tracking-widest uppercase">
                Cover Art
              </p>
            </div>
          </motion.div>

          {/* Countdown Timer */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="bg-card/50 backdrop-blur-sm rounded-2xl p-8 mb-12 border border-border"
          >
            <div className="grid grid-cols-4 gap-4 max-w-md mx-auto">
              {Object.entries(countdown).map(([unit, value]) => (
                <div key={unit} className="text-center">
                  <div className="text-3xl md:text-4xl font-serif font-bold text-primary">
                    {String(value).padStart(2, '0')}
                  </div>
                  <div className="text-xs uppercase tracking-widest text-foreground/50 font-sans mt-1">
                    {unit}
                  </div>
                </div>
              ))}
            </div>
            <p className="text-center text-sm text-foreground/50 font-sans mt-4">
              Until the release
            </p>
          </motion.div>

          {/* Listen Now / Pre-save Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="flex flex-wrap gap-4 justify-center mb-12"
          >
            <a
              href={preSaveLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-8 py-4 bg-primary text-primary-foreground rounded-full font-serif text-lg hover:scale-105 transition-transform duration-300 shadow-lg shadow-primary/20"
            >
              <Heart size={20} />
              Pre-save Now
            </a>
            <a
              href={teaserLink}
              className="inline-flex items-center gap-3 px-8 py-4 border-2 border-primary text-primary rounded-full font-serif text-lg hover:bg-primary hover:text-primary-foreground transition-all duration-300"
            >
              <Play size={20} />
              Watch Teaser
            </a>
          </motion.div>

          {/* Streaming Platforms - Now with working links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="flex flex-wrap gap-3 justify-center mb-16"
          >
            {socialPlatforms.map((platform, i) => (
              <a
                key={i}
                href={platform.link}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 bg-card border border-border rounded-full hover:border-primary hover:scale-105 transition-all duration-300 group"
              >
                <platform.icon className="w-4 h-4" style={{ color: platform.color }} />
                <span className="text-sm font-sans font-medium" style={{ color: platform.color }}>
                  {platform.label}
                </span>
              </a>
            ))}
          </motion.div>

          {/* Social Proof / Testimonial */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="text-center"
          >
            <div className="flex items-center justify-center gap-1 text-primary mb-2">
              {[...Array(5)].map((_, i) => (
                <Heart key={i} size={16} fill="currentColor" />
              ))}
            </div>
            <p className="text-foreground/60 font-sans text-sm">
              "This song means everything to me. It's about giving love one more chance." <br />
              <span className="text-foreground font-medium">— {artistName}</span>
            </p>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </>
  );
}