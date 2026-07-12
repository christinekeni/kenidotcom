import { motion, AnimatePresence } from "motion/react";
import { X, Heart, Sparkles, Loader2 } from "lucide-react";
import { 
  SiSpotify, 
  SiApplemusic, 
  SiYoutube, 
  SiInstagram, 
  SiTiktok 
} from "react-icons/si";
import { useState } from "react";
import { subscribeToKit } from "../../lib/kit";

interface PromoPopupProps {
  isOpen: boolean;
  onClose: () => void;
  songTitle?: string;
  releaseDate?: string;
  preSaveLink?: string;
  spotifyLink?: string;
  appleMusicLink?: string;
  youtubeLink?: string;
  instagramLink?: string;
  tiktokLink?: string;
}

export function PromoPopup({ 
  isOpen, 
  onClose, 
  songTitle = "One More Chance",
  releaseDate = "July 17th",
  preSaveLink = "https://tr.ee/hN9MwjKVi7",
  spotifyLink = "https://open.spotify.com/artist/21LJ42jv6U2xp8xLROCAME?si=GesYVlq3RmOysDFqHUUt0w",
  appleMusicLink = "https://music.apple.com/us/artist/keni/1871144365",
  youtubeLink = "https://youtube.com/ChrstineKeni",
  instagramLink = "https://instagram.com/ChristineKeni",
  tiktokLink = "https://tiktok.com/@ChristineKeni"
}: PromoPopupProps) {
  const [email, setEmail] = useState('');
  const [firstName, setFirstName] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      await subscribeToKit({
        email: email,
        firstName: firstName,
        tags: ["promo-popup", "one-more-chance"]
      });
      
      setSubmitted(true);
      setTimeout(() => {
        onClose();
      }, 3000);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  // Function to handle pre-save with link
  const handlePreSave = () => {
    if (preSaveLink) {
      window.open(preSaveLink, '_blank');
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50"
          />
          
          {/* Popup */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.8, opacity: 0, y: 20 }}
            transition={{ type: "spring", damping: 25 }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-[90%] max-w-md max-h-[90vh] overflow-y-auto"
          >
            <div className="bg-card rounded-2xl shadow-2xl overflow-hidden relative border border-border">
              {/* Close button */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 z-10 text-foreground/50 hover:text-foreground transition-colors bg-black/5 dark:bg-white/5 rounded-full p-2 hover:bg-black/10 dark:hover:bg-white/10"
              >
                <X size={20} />
              </button>

              {/* Visual header */}
              <div className="bg-gradient-to-r from-primary/20 to-secondary/20 p-8 text-center relative overflow-hidden">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="absolute -top-10 -right-10 w-32 h-32 bg-primary/10 rounded-full blur-2xl"
                />
                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                  className="absolute -bottom-10 -left-10 w-32 h-32 bg-secondary/10 rounded-full blur-2xl"
                />
                
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                >
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/20 rounded-full text-primary text-xs font-medium uppercase tracking-widest mb-4">
                    <Sparkles size={12} />
                    New Release
                  </div>
                  <h3 className="font-serif text-3xl font-bold text-foreground">
                    {songTitle.split(' ').map((word, i, arr) => 
                      i === arr.length - 1 ? (
                        <span key={i} className="text-primary">{word}</span>
                      ) : (
                        <span key={i}>{word} </span>
                      )
                    )}
                  </h3>
                  <p className="text-foreground/60 font-sans text-sm mt-2">
                    Out {releaseDate} • Pre-save now
                  </p>
                </motion.div>
              </div>

              {/* Content */}
              <div className="p-6">
                {!submitted ? (
                  <>
                    <p className="text-foreground/70 font-sans text-sm text-center mb-4">
                      Be the first to hear it. Sign up for early access and exclusive content.
                    </p>
                    
                    <form onSubmit={handleSubmit} className="space-y-3">
                      <input
                        type="text"
                        placeholder="Your first name"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        className="w-full px-4 py-3 bg-input-background border border-border rounded-full text-foreground placeholder-foreground/40 focus:outline-none focus:ring-2 focus:ring-primary font-sans text-sm"
                      />
                      <input
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className="w-full px-4 py-3 bg-input-background border border-border rounded-full text-foreground placeholder-foreground/40 focus:outline-none focus:ring-2 focus:ring-primary font-sans text-sm"
                      />
                      {error && (
                        <p className="text-red-500 text-xs font-sans text-center">{error}</p>
                      )}
                      <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full py-3 bg-primary text-primary-foreground rounded-full font-serif font-medium hover:scale-105 transition-transform duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {isLoading ? (
                          <>
                            <Loader2 size={16} className="animate-spin" />
                            Subscribing...
                          </>
                        ) : (
                          <>
                            <Heart size={16} />
                            Pre-save Now
                          </>
                        )}
                      </button>
                    </form>

                    {/* OR you could add a separate button for the preSaveLink */}
                    <div className="mt-3 text-center">
                      <button
                        onClick={handlePreSave}
                        className="text-xs text-foreground/40 hover:text-primary font-sans transition-colors underline"
                      >
                        Or pre-save directly →
                      </button>
                    </div>

                    {/* Social platform icons */}
                    <div className="flex items-center gap-3 justify-center mt-4">
                      {[
                        { icon: SiSpotify, color: '#1DB954', label: 'Spotify', link: spotifyLink },
                        { icon: SiApplemusic, color: '#FA233B', label: 'Apple Music', link: appleMusicLink },
                        { icon: SiYoutube, color: '#FF0000', label: 'YouTube', link: youtubeLink },
                        { icon: SiInstagram, color: '#E4405F', label: 'Instagram', link: instagramLink },
                        { icon: SiTiktok, color: '#000000', label: 'TikTok', link: tiktokLink },
                      ].map((platform, i) => (
                        <a
                          key={i}
                          href={platform.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-8 h-8 rounded-full bg-card border border-border flex items-center justify-center hover:border-primary hover:scale-110 transition-all duration-300"
                          style={{ color: platform.color }}
                          aria-label={platform.label}
                        >
                          <platform.icon size={14} />
                        </a>
                      ))}
                    </div>

                    <div className="flex items-center gap-2 justify-center mt-4">
                      <div className="flex -space-x-2">
                        {[...Array(3)].map((_, i) => (
                          <div key={i} className="w-6 h-6 rounded-full bg-primary/20 border-2 border-card flex items-center justify-center text-[8px] font-bold text-primary">
                            {String.fromCharCode(65 + i)}
                          </div>
                        ))}
                      </div>
                      <span className="text-xs text-foreground/40 font-sans">
                        {Math.floor(Math.random() * 500) + 100}+ fans pre-saved
                      </span>
                    </div>
                  </>
                ) : (
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="text-center py-6"
                  >
                    <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Heart size={32} className="text-green-500 fill-green-500" />
                    </div>
                    <h4 className="font-serif text-xl font-bold text-foreground mb-2">
                      You're on the list!
                    </h4>
                    <p className="text-foreground/60 font-sans text-sm">
                      We'll notify you when "{songTitle}" drops.
                    </p>
                  </motion.div>
                )}

                <button
                  onClick={onClose}
                  className="w-full mt-4 text-xs text-foreground/40 hover:text-foreground font-sans transition-colors"
                >
                  No thanks, I'll listen later
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}