import { motion } from "motion/react";
import Masonry, { ResponsiveMasonry } from "react-responsive-masonry";
import { Instagram } from "lucide-react";
import { useEffect, useState } from "react";

export function Gallery() {
  const [images, setImages] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Dynamically import all images matching keni* with various extensions
    const loadImages = async () => {
      try {
        // This will match both .jpg and .JPG (case-insensitive)
        const imageModules = import.meta.glob('../../../assets/onemorechance/onemorechance*.{jpg,JPG,jpeg,JPEG}', { 
          eager: true,
          import: 'default'
        });
        
        const imageArray = Object.values(imageModules) as string[];
        
        // Shuffle the array for random order
        const shuffled = [...imageArray].sort(() => Math.random() - 0.5);
        setImages(shuffled);
      } catch (error) {
        console.error("Error loading images:", error);
      } finally {
        setLoading(false);
      }
    };

    loadImages();
  }, []);

  if (loading) {
    return (
      <section id="gallery" className="py-24 bg-background relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-serif text-5xl md:text-6xl text-foreground mb-4 font-bold tracking-wide">
              Lookbook
            </h2>
            <p className="font-sans text-primary uppercase tracking-widest text-sm font-medium">
              Behind the Scenes of the One More Chance Video Shoot
            </p>
          </div>
          <div className="grid grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="bg-muted rounded-xl animate-pulse h-64" />
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="gallery" className="py-24 bg-background relative overflow-hidden">
      {/* --- Scattered scribbles across the Gallery section --- */}
      <div className="absolute inset-0 z-0 pointer-events-none" aria-hidden="true">
        {/* top-left */}
        <span className="scribble-shape scribble-squiggle top-[6%] left-[3%] w-14 h-7 opacity-25 rotate-6" style={{ animationDelay: "0.1s" }} />
        <span className="scribble-shape scribble-star top-[12%] left-[10%] w-4 h-4 opacity-30 rotate-25" style={{ animationDelay: "0.2s" }} />
        <span className="scribble-shape scribble-burst top-[4%] left-[20%] w-9 h-9 opacity-20" style={{ animationDelay: "0.3s" }} />

        {/* top-right */}
        <span className="scribble-shape scribble-zigzag top-[8%] right-[5%] w-14 h-8 opacity-25 -rotate-8" style={{ animationDelay: "0.2s" }} />
        <span className="scribble-shape scribble-diamond top-[16%] right-[11%] w-6 h-6 opacity-30 rotate-12" style={{ animationDelay: "0.4s" }} />
        <span className="scribble-shape scribble-spiral top-[4%] right-[20%] w-9 h-9 opacity-20" style={{ animationDelay: "0.5s" }} />

        {/* mid-left */}
        <span className="scribble-shape scribble-wave top-[40%] left-[2%] w-14 h-7 opacity-20 -rotate-4" style={{ animationDelay: "0.5s" }} />
        <span className="scribble-shape scribble-cross top-[52%] left-[6%] w-5 h-5 opacity-25 rotate-15" style={{ animationDelay: "0.7s" }} />
        <span className="scribble-shape scribble-dot top-[64%] left-[4%] w-2.5 h-2.5 opacity-40" style={{ animationDelay: "0.8s" }} />
        <span className="scribble-shape scribble-triangle top-[76%] left-[7%] w-6 h-6 opacity-25 -rotate-18" style={{ animationDelay: "0.9s" }} />

        {/* mid-right */}
        <span className="scribble-shape scribble-squiggle top-[44%] right-[3%] w-14 h-7 opacity-20 rotate-10" style={{ animationDelay: "0.6s" }} />
        <span className="scribble-shape scribble-triangle top-[56%] right-[9%] w-6 h-6 opacity-25 -rotate-18" style={{ animationDelay: "0.9s" }} />
        <span className="scribble-shape scribble-star top-[68%] right-[4%] w-4 h-4 opacity-30 rotate-40" style={{ animationDelay: "1.1s" }} />
        <span className="scribble-shape scribble-cross top-[80%] right-[8%] w-5 h-5 opacity-25 rotate-20" style={{ animationDelay: "1.2s" }} />

        {/* bottom-left */}
        <span className="scribble-shape scribble-burst bottom-[10%] left-[5%] w-8 h-8 opacity-20" style={{ animationDelay: "1.0s" }} />
        <span className="scribble-shape scribble-zigzag bottom-[4%] left-[14%] w-12 h-7 opacity-20 rotate-5" style={{ animationDelay: "1.2s" }} />
        <span className="scribble-shape scribble-diamond bottom-[16%] left-[3%] w-5 h-5 opacity-25" style={{ animationDelay: "1.3s" }} />

        {/* bottom-right */}
        <span className="scribble-shape scribble-wave bottom-[12%] right-[4%] w-12 h-6 opacity-20 rotate-8" style={{ animationDelay: "1.1s" }} />
        <span className="scribble-shape scribble-spiral bottom-[5%] right-[11%] w-8 h-8 opacity-20" style={{ animationDelay: "1.3s" }} />
        <span className="scribble-shape scribble-cross bottom-[18%] right-[2%] w-5 h-5 opacity-25 -rotate-10" style={{ animationDelay: "1.4s" }} />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16 relative"
        >
          {/* Scribble accents around the heading */}
          <span
            className="scribble-shape scribble-star absolute -top-4 left-1/4 w-4 h-4 opacity-50 rotate-20 hidden md:block"
            style={{ animationDelay: "0.2s" }}
            aria-hidden="true"
          />
          <span
            className="scribble-shape scribble-burst absolute -top-2 right-1/4 w-8 h-8 opacity-35 hidden md:block"
            style={{ animationDelay: "0.4s" }}
            aria-hidden="true"
          />
          <span
            className="scribble-shape scribble-squiggle absolute -bottom-6 left-1/3 w-12 h-6 opacity-35 -rotate-6 hidden md:block"
            style={{ animationDelay: "0.6s" }}
            aria-hidden="true"
          />

          <h2 className="font-serif text-5xl md:text-6xl text-foreground mb-4 font-bold tracking-wide">
            <span className="scribble-circle-thin relative inline-block">Lookbook</span>
          </h2>
          <p className="font-sans text-primary uppercase tracking-widest text-sm font-medium scribble-underline">
            Exclusive BTS of the One More Chance Video Shoot
          </p>
        </motion.div>

        {images.length > 0 ? (
          <ResponsiveMasonry
            columnsCountBreakPoints={{ 350: 1, 750: 2, 900: 3 }}
          >
            <Masonry gutter="24px">
              {images.map((image, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="relative group overflow-hidden rounded-xl mb-6"
                >
                  <img
                    src={image}
                    alt={`Keni - Gallery image ${i + 1}`}
                    className="w-full h-auto block object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 border-[3px] border-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl pointer-events-none z-10" />
                  <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  {/* Per-tile scribble accent — alternates by index */}
                  {i % 3 === 0 && (
                    <span
                      className="scribble-shape scribble-star absolute top-3 right-3 w-4 h-4 opacity-50 rotate-20 z-20 pointer-events-none"
                      style={{ animationDelay: `${0.2 + i * 0.05}s` }}
                      aria-hidden="true"
                    />
                  )}
                  {i % 3 === 1 && (
                    <span
                      className="scribble-shape scribble-squiggle absolute bottom-3 left-3 w-10 h-5 opacity-45 -rotate-6 z-20 pointer-events-none"
                      style={{ animationDelay: `${0.2 + i * 0.05}s` }}
                      aria-hidden="true"
                    />
                  )}
                  {i % 3 === 2 && (
                    <span
                      className="scribble-shape scribble-cross absolute top-3 left-3 w-4 h-4 opacity-45 rotate-15 z-20 pointer-events-none"
                      style={{ animationDelay: `${0.2 + i * 0.05}s` }}
                      aria-hidden="true"
                    />
                  )}
                </motion.div>
              ))}
            </Masonry>
          </ResponsiveMasonry>
        ) : (
          <div className="text-center py-12">
            <p className="text-foreground/60 font-sans">No images found in gallery</p>
          </div>
        )}

        <div className="text-center mt-16 relative">
          {/* Scribble accents around the Instagram button */}
          <span
            className="scribble-shape scribble-star absolute -top-4 left-1/2 -translate-x-24 w-5 h-5 opacity-50 rotate-25"
            style={{ animationDelay: "0.3s" }}
            aria-hidden="true"
          />
          <span
            className="scribble-shape scribble-arrow absolute -bottom-6 left-1/2 translate-x-20 opacity-50 rotate-12"
            style={{ animationDelay: "0.5s" }}
            aria-hidden="true"
          />

          <motion.a
            href="https://instagram.com/ChristineKeni"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-3 px-8 py-4 border-2 border-primary text-primary rounded-full font-serif text-lg hover:bg-primary hover:text-primary-foreground transition-all duration-300 scribble-frame"
          >
            <Instagram size={20} />
            <span className="font-bold tracking-wide font-serif">View More on Instagram</span>
          </motion.a>
        </div>
      </div>
    </section>
  );
}