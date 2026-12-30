import { motion } from "motion/react";
import heroImage from "../../../assets/keni14.jpg";

export function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-32">
      {/* Background Image with Parallax/Zoom Effect */}
      <motion.div
        className="absolute inset-0 z-0"
        initial={{ scale: 1.4, opacity: 0 }}
        animate={{ scale: 1.2, opacity: 1 }}
        transition={{ duration: 2.5, ease: "easeOut" }}
        style={{
          backgroundImage: `url(${heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center 60%',
          backgroundRepeat: 'no-repeat'
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-transparent to-transparent z-10" />
      </motion.div>

      {/* --- Scattered scribbles across the whole hero (outside the ring) --- */}
      <div className="absolute inset-0 z-10 pointer-events-none" aria-hidden="true">
        {/* top-left cluster */}
        <span className="scribble-shape scribble-squiggle top-[12%] left-[6%] w-16 h-8 opacity-35 rotate-6" style={{ animationDelay: "0.2s" }} />
        <span className="scribble-shape scribble-star top-[18%] left-[14%] w-5 h-5 opacity-45 rotate-25" style={{ animationDelay: "0.4s" }} />
        <span className="scribble-shape scribble-burst top-[26%] left-[4%] w-12 h-12 opacity-25" style={{ animationDelay: "0.6s" }} />

        {/* top-right cluster */}
        <span className="scribble-shape scribble-zigzag top-[10%] right-[8%] w-16 h-9 opacity-35 -rotate-8" style={{ animationDelay: "0.3s" }} />
        <span className="scribble-shape scribble-diamond top-[20%] right-[16%] w-7 h-7 opacity-45 rotate-12" style={{ animationDelay: "0.5s" }} />
        <span className="scribble-shape scribble-spiral top-[30%] right-[5%] w-12 h-12 opacity-25" style={{ animationDelay: "0.7s" }} />

        {/* mid-left */}
        <span className="scribble-shape scribble-wave top-[44%] left-[3%] w-16 h-8 opacity-35 -rotate-4" style={{ animationDelay: "0.8s" }} />
        <span className="scribble-shape scribble-cross top-[54%] left-[10%] w-7 h-7 opacity-45 rotate-15" style={{ animationDelay: "1.0s" }} />
        <span className="scribble-shape scribble-dot top-[64%] left-[5%] w-3 h-3 opacity-60" style={{ animationDelay: "1.1s" }} />

        {/* mid-right */}
        <span className="scribble-shape scribble-squiggle top-[48%] right-[4%] w-16 h-8 opacity-35 rotate-10" style={{ animationDelay: "0.9s" }} />
        <span className="scribble-shape scribble-triangle top-[58%] right-[12%] w-8 h-8 opacity-40 -rotate-18" style={{ animationDelay: "1.1s" }} />
        <span className="scribble-shape scribble-star top-[68%] right-[6%] w-5 h-5 opacity-50 rotate-40" style={{ animationDelay: "1.3s" }} />

        {/* bottom-left cluster */}
        <span className="scribble-shape scribble-burst bottom-[18%] left-[8%] w-10 h-10 opacity-30" style={{ animationDelay: "1.2s" }} />
        <span className="scribble-shape scribble-zigzag bottom-[10%] left-[16%] w-14 h-8 opacity-30 rotate-5" style={{ animationDelay: "1.4s" }} />
        <span className="scribble-shape scribble-diamond bottom-[22%] left-[3%] w-6 h-6 opacity-40" style={{ animationDelay: "1.5s" }} />

        {/* bottom-right cluster */}
        <span className="scribble-shape scribble-wave bottom-[20%] right-[6%] w-14 h-7 opacity-30 rotate-8" style={{ animationDelay: "1.3s" }} />
        <span className="scribble-shape scribble-spiral bottom-[12%] right-[14%] w-10 h-10 opacity-30" style={{ animationDelay: "1.5s" }} />
        <span className="scribble-shape scribble-cross bottom-[24%] right-[3%] w-6 h-6 opacity-40 -rotate-10" style={{ animationDelay: "1.6s" }} />

        {/* top-center tiny accents */}
        <span className="scribble-shape scribble-dot top-[8%] left-[48%] w-2.5 h-2.5 opacity-60" style={{ animationDelay: "0.3s" }} />
        <span className="scribble-shape scribble-star top-[6%] left-[58%] w-4 h-4 opacity-45 -rotate-25" style={{ animationDelay: "0.5s" }} />
      </div>

      {/* Content */}
      <div className="relative z-20 text-center px-4 max-w-5xl mx-auto flex flex-col items-center">
        {/* KENI + surrounding scribbles */}
        <motion.h1
          className="font-serif text-[15vw] leading-[0.8] text-background mix-blend-overlay opacity-90 tracking-tight relative"
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
        >
          <span className="scribble-circle-thin relative inline-block z-10">KENI</span>

          {/* --- Scribble ring around KENI --- */}
          <span className="scribble-ring z-0" aria-hidden="true">
            {/* Top arc */}
            <span className="scribble-shape scribble-star top-[-2%] left-[18%] w-4 h-4 opacity-60 rotate-12" style={{ animationDelay: "0s" }} />
            <span className="scribble-shape scribble-squiggle top-[-6%] left-[32%] w-12 h-6 opacity-50" style={{ animationDelay: "0.1s" }} />
            <span className="scribble-shape scribble-diamond top-[-3%] left-[46%] w-7 h-7 opacity-60" style={{ animationDelay: "0.2s" }} />
            <span className="scribble-shape scribble-burst top-[-4%] left-[74%] w-10 h-10 opacity-40" style={{ animationDelay: "0.4s" }} />

            {/* Right arc */}
            <span className="scribble-shape scribble-zigzag top-[14%] right-[-4%] w-12 h-7 opacity-50" style={{ animationDelay: "0.5s" }} />
            <span className="scribble-shape scribble-star top-[30%] right-[-3%] w-4 h-4 opacity-60 -rotate-20" style={{ animationDelay: "0.6s" }} />
            <span className="scribble-shape scribble-spiral top-[45%] right-[-5%] w-10 h-10 opacity-40" style={{ animationDelay: "0.7s" }} />
            <span className="scribble-shape scribble-dot top-[60%] right-[-2%] w-3 h-3 opacity-70" style={{ animationDelay: "0.8s" }} />
            <span className="scribble-shape scribble-triangle top-[74%] right-[-2%] w-7 h-7 opacity-50" style={{ animationDelay: "0.9s" }} />

            {/* Bottom arc */}
            <span className="scribble-shape scribble-wave bottom-[-6%] left-[56%] w-14 h-7 opacity-50" style={{ animationDelay: "1.1s" }} />
            <span className="scribble-shape scribble-cross bottom-[-4%] left-[42%] w-7 h-7 opacity-60" style={{ animationDelay: "1.2s" }} />
            <span className="scribble-shape scribble-star bottom-[-5%] left-[28%] w-4 h-4 opacity-60 rotate-35" style={{ animationDelay: "1.3s" }} />
            <span className="scribble-shape scribble-squiggle bottom-[-2%] left-[14%] w-12 h-6 opacity-50" style={{ animationDelay: "1.4s" }} />

            {/* Left arc */}
            <span className="scribble-shape scribble-diamond top-[70%] left-[-3%] w-7 h-7 opacity-60" style={{ animationDelay: "1.5s" }} />
            <span className="scribble-shape scribble-spiral top-[40%] left-[-5%] w-10 h-10 opacity-40" style={{ animationDelay: "1.7s" }} />
            <span className="scribble-shape scribble-zigzag top-[25%] left-[-4%] w-12 h-7 opacity-50" style={{ animationDelay: "1.8s" }} />
            <span className="scribble-shape scribble-burst top-[10%] left-[-2%] w-9 h-9 opacity-40" style={{ animationDelay: "1.9s" }} />

            {/* Extra inner accents added */}
            <span className="scribble-shape scribble-dot top-[8%] left-[40%] w-2.5 h-2.5 opacity-60" style={{ animationDelay: "2.0s" }} />
            <span className="scribble-shape scribble-star top-[20%] left-[64%] w-3.5 h-3.5 opacity-50 rotate-45" style={{ animationDelay: "2.1s" }} />
            <span className="scribble-shape scribble-cross top-[52%] left-[78%] w-5 h-5 opacity-45 rotate-20" style={{ animationDelay: "2.2s" }} />
            <span className="scribble-shape scribble-diamond top-[86%] left-[52%] w-5 h-5 opacity-45 -rotate-12" style={{ animationDelay: "2.3s" }} />
            <span className="scribble-shape scribble-dot top-[36%] left-[8%] w-2 h-2 opacity-55" style={{ animationDelay: "2.4s" }} />
          </span>
        </motion.h1>

        <motion.p
          className="mt-8 font-sans text-xl md:text-2xl text-primary font-medium tracking-widest uppercase scribble-underline"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 1, ease: "easeOut" }}
        >
          Singer / Songwriter
        </motion.p>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 text-background/70"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <span className="text-xs uppercase tracking-widest mb-2 block text-center">Scroll</span>
        <div className="w-[1px] h-12 bg-current mx-auto" />
      </motion.div>
    </section>
  );
}