import { motion } from "motion/react";
import { Music as MusicIcon, Sparkles } from "lucide-react";
import { useState } from "react";

// Lyrics for "Ushago" - Latest Release
const ushagoLyrics = {
  original: [
    "Stori stori? (Stori come)",
    "Haiya basi",
    "",
    "I'll tell you why we don't go",
    "I'll tell you why we don't go",
    "",
    "1990-something,",
    "My mother met my father at a church thing",
    "A dojo and I think they fell in love",
    "Or at least,",
    "They liked each other enough",
    "1990-something,",
    "My mother and my father meet their offspring",
    "My brother is born into this world",
    "And five years later there's a little girl",
    "(that's me)",
    "",
    "I'll tell you why we don't go (to ushago)",
    "I'll tell you why we don't go (to ushago)",
    "I'll tell you why we don't go (to ushago)",
    "Anymore",
    "",
    "2020-something,",
    "I'm studying",
    "I hear my parents fighting",
    "My mother takes a walk to clear her mind",
    "Then she says",
    "\"Nampea Keni talaka\"",
    "(you're going to leave my father?)",
    "2020-something",
    "We're packing up our bags",
    "We leave the big things",
    "The beddings and the couch we'll do without",
    "My father we'll do without",
    "",
    "I'll tell you why we don't go (to ushago)",
    "I'll tell you why we don't go (to ushago)",
    "I'll tell you why we don't go (to ushago)",
    "Anymore",
    "I'll tell you why we don't go (to ushago)",
    "I'll tell you why we don't go (to ushago)",
    "I'll tell you why we don't go (to ushago)",
    "Anymore",
    "",
    "Wanakemeana na",
    "Wanajibizana na",
    "Wanafukuzana na",
    "Wanaachana na",
    "Shagz haturudi juu",
    "Hawasikizani juu",
    "Hawaelewani na",
    "Juu ya hiyo stori nipe shot!"
  ],
  translation: [
    "Story story? (Story come)",
    "Alright then",
    "",
    "I'll tell you why we don't go",
    "I'll tell you why we don't go",
    "",
    "1990-something,",
    "My mother met my father at a church thing",
    "A dojo and I think they fell in love",
    "Or at least,",
    "They liked each other enough",
    "1990-something,",
    "My mother and my father meet their offspring",
    "My brother is born into this world",
    "And five years later there's a little girl",
    "(that's me)",
    "",
    "I'll tell you why we don't go (to the village)",
    "I'll tell you why we don't go (to the village)",
    "I'll tell you why we don't go (to the village)",
    "Anymore",
    "",
    "2020-something,",
    "I'm studying",
    "I hear my parents fighting",
    "My mother takes a walk to clear her mind",
    "Then she says",
    "\"I'm giving Keni a divorce\"",
    "(you're going to leave my father?)",
    "2020-something",
    "We're packing up our bags",
    "We leave the big things",
    "The beddings and the couch we'll do without",
    "My father we'll do without",
    "",
    "I'll tell you why we don't go (to the village)",
    "I'll tell you why we don't go (to the village)",
    "I'll tell you why we don't go (to the village)",
    "Anymore",
    "I'll tell you why we don't go (to the village)",
    "I'll tell you why we don't go (to the village)",
    "I'll tell you why we don't go (to the village)",
    "Anymore",
    "",
    "They yell at each other and",
    "They argue with each other and",
    "They chase each other and",
    "They leave each other and",
    "We don't go back to the village because",
    "They don't listen to each other because",
    "They don't understand each other and",
    "About that story, give me a shot!"
  ]
};

// Lyrics for "Mzungu Man" - Previous Release
const mzunguManLyrics = {
  original: [
    "I'm telling you this story just like I heard it",
    "Personally, I would never do this shit",
    "His eyes were blue and his cheeks were pink",
    "He said hello and bought me a drink",
    "He's visiting Nairobi so that means money",
    "And if you're white and broke get away from me",
    "I know my ancestors would cry",
    "But every single time I'm around this guy, I go",
    "",
    "Zunguzunguguzunguzeng, I fell in love with a mzungu man",
    "Zunguzunguguzunguzeng, I fell in love with a mzungu man",
    "Zunguzunguguzunguzeng, I fell in love with a mzungu man",
    "Zunguzunguguzunguzeng, I fell in love with a mzungu man",
    "",
    "Ku shung peng-ah, we met in Karen-ah",
    "It took two weeks to be his girlfriend-ah",
    "He cooks and cleans and he copped me a car",
    "And in 10 years imma have that green card, I go",
    "Ku shung peng, kushushu shung peng",
    "I pay him attention and he pay for me rent",
    "I pay him a visit in the Upper East and",
    "When we get married we'll have mixed children, ah!",
    "",
    "Zunguzunguguzunguzeng, I fell in love with a mzungu man",
    "Zunguzunguguzunguzeng, I fell in love with a mzungu man",
    "Zunguzunguguzunguzeng, I fell in love with a mzungu man",
    "Zunguzunguguzunguzeng, I fell in love with a mzungu man",
    "",
    "I told my friends and they weren't that nice",
    "They asked me what I'm doing with a white guy",
    "They said \"His people might be judgy and his family might criticize\"",
    "But how should I remember when I'm looking into his eyes",
    "I told my father, he told my mama",
    "And when she sees his face there's drama",
    "And I hate to make her cry",
    "But every single time I'm around this guy I go",
    "",
    "Zunguzunguguzunguzeng, I fell in love with a mzungu man",
    "Zunguzunguguzunguzeng, I fell in love with a mzungu man",
    "Zunguzunguguzunguzeng, I fell in love with a mzungu man",
    "Zunguzunguguzunguzeng, I fell in love with a mzungu man"
  ],
  translation: [
    "I'm telling you this story just like I heard it",
    "Personally, I would never do this shit",
    "His eyes were blue and his cheeks were pink",
    "He said hello and bought me a drink",
    "He's visiting Nairobi so that means money",
    "And if you're white and broke get away from me",
    "I know my ancestors would cry",
    "But every single time I'm around this guy, I go",
    "",
    "Zunguzunguguzunguzeng, I fell in love with a white man",
    "Zunguzunguguzunguzeng, I fell in love with a white man",
    "Zunguzunguguzunguzeng, I fell in love with a white man",
    "Zunguzunguguzunguzeng, I fell in love with a white man",
    "",
    "Ku shung peng-ah, we met in Karen-ah",
    "It took two weeks to be his girlfriend-ah",
    "He cooks and cleans and he copped me a car",
    "And in 10 years imma have that green card, I go",
    "Ku shung peng, kushushu shung peng",
    "I pay him attention and he pay for me rent",
    "I pay him a visit in the Upper East and",
    "When we get married we'll have mixed children, ah!",
    "",
    "Zunguzunguguzunguzeng, I fell in love with a white man",
    "Zunguzunguguzunguzeng, I fell in love with a white man",
    "Zunguzunguguzunguzeng, I fell in love with a white man",
    "Zunguzunguguzunguzeng, I fell in love with a white man",
    "",
    "I told my friends and they weren't that nice",
    "They asked me what I'm doing with a white guy",
    "They said \"His people might be judgy and his family might criticize\"",
    "But how should I remember when I'm looking into his eyes",
    "I told my father, he told my mama",
    "And when she sees his face there's drama",
    "And I hate to make her cry",
    "But every single time I'm around this guy I go",
    "",
    "Zunguzunguguzunguzeng, I fell in love with a white man",
    "Zunguzunguguzunguzeng, I fell in love with a white man",
    "Zunguzunguguzunguzeng, I fell in love with a white man",
    "Zunguzunguguzunguzeng, I fell in love with a white man"
  ]
};

// Helper: returns true if the original line differs from its translation
// (i.e., the line is in Swahili / needs translating)
function needsTranslation(originalLine: string, translatedLine: string) {
  return originalLine.trim() !== "" && originalLine !== translatedLine;
}

export function Music() {
  const [isTranslated, setIsTranslated] = useState(false);
  const [showMzunguMan, setShowMzunguMan] = useState(false);

  const currentLyrics = showMzunguMan ? mzunguManLyrics : ushagoLyrics;
  const currentTitle = showMzunguMan ? "Mzungu Man" : "Ushago";
  const currentYear = showMzunguMan ? "2026" : "2026";
  const currentSpotifyTrack = showMzunguMan 
    ? "https://open.spotify.com/embed/track/1Nj5vHHP5OsJeBamZx86SP?utm_source=generator&theme=0"
    : "https://open.spotify.com/embed/track/7euGNn0qgAGJ0n4f5vLHTH?utm_source=generator&theme=0";

  return (
    <section id="music" className="py-24 bg-background relative overflow-hidden">
      {/* --- Scattered scribbles across the Music section --- */}
      <div className="absolute inset-0 z-0 pointer-events-none" aria-hidden="true">
        {/* top-left */}
        <span className="scribble-shape scribble-squiggle top-[6%] left-[3%] w-14 h-7 opacity-25 rotate-6" style={{ animationDelay: "0.1s" }} />
        <span className="scribble-shape scribble-star top-[12%] left-[10%] w-4 h-4 opacity-30 rotate-25" style={{ animationDelay: "0.2s" }} />
        <span className="scribble-shape scribble-burst top-[4%] left-[22%] w-9 h-9 opacity-20" style={{ animationDelay: "0.3s" }} />

        {/* top-right */}
        <span className="scribble-shape scribble-zigzag top-[8%] right-[5%] w-14 h-8 opacity-25 -rotate-8" style={{ animationDelay: "0.2s" }} />
        <span className="scribble-shape scribble-diamond top-[16%] right-[12%] w-6 h-6 opacity-30 rotate-12" style={{ animationDelay: "0.4s" }} />

        {/* mid-left */}
        <span className="scribble-shape scribble-wave top-[40%] left-[2%] w-14 h-7 opacity-20 -rotate-4" style={{ animationDelay: "0.5s" }} />
        <span className="scribble-shape scribble-cross top-[52%] left-[6%] w-5 h-5 opacity-25 rotate-15" style={{ animationDelay: "0.7s" }} />
        <span className="scribble-shape scribble-dot top-[64%] left-[4%] w-2.5 h-2.5 opacity-40" style={{ animationDelay: "0.8s" }} />

        {/* mid-right */}
        <span className="scribble-shape scribble-squiggle top-[44%] right-[3%] w-14 h-7 opacity-20 rotate-10" style={{ animationDelay: "0.6s" }} />
        <span className="scribble-shape scribble-triangle top-[56%] right-[9%] w-6 h-6 opacity-25 -rotate-18" style={{ animationDelay: "0.9s" }} />
        <span className="scribble-shape scribble-star top-[68%] right-[4%] w-4 h-4 opacity-30 rotate-40" style={{ animationDelay: "1.1s" }} />

        {/* bottom-left */}
        <span className="scribble-shape scribble-burst bottom-[10%] left-[5%] w-8 h-8 opacity-20" style={{ animationDelay: "1.0s" }} />
        <span className="scribble-shape scribble-zigzag bottom-[4%] left-[14%] w-12 h-7 opacity-20 rotate-5" style={{ animationDelay: "1.2s" }} />

        {/* bottom-right */}
        <span className="scribble-shape scribble-wave bottom-[12%] right-[4%] w-12 h-6 opacity-20 rotate-8" style={{ animationDelay: "1.1s" }} />
        <span className="scribble-shape scribble-spiral bottom-[5%] right-[11%] w-8 h-8 opacity-20" style={{ animationDelay: "1.3s" }} />
        <span className="scribble-shape scribble-cross bottom-[16%] right-[2%] w-5 h-5 opacity-25 -rotate-10" style={{ animationDelay: "1.4s" }} />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Toggle between releases */}
        <div className="flex justify-center gap-4 mb-12">
          <button
            onClick={() => setShowMzunguMan(false)}
            className={`px-6 py-2 rounded-full font-serif font-medium transition-all duration-300 relative ${
              !showMzunguMan 
                ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/20 scribble-underline' 
                : 'bg-card text-foreground/60 hover:text-foreground border border-border'
            }`}
          >
            Ushago
          </button>
          <button
            onClick={() => setShowMzunguMan(true)}
            className={`px-6 py-2 rounded-full font-serif font-medium transition-all duration-300 relative ${
              showMzunguMan 
                ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/20 scribble-underline' 
                : 'bg-card text-foreground/60 hover:text-foreground border border-border'
            }`}
          >
            Mzungu Man
          </button>
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Spotify Player */}
          <motion.div 
            key={currentTitle}
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative group"
          >
            {/* Latest Release Badge - Only show for Ushago */}
            {!showMzunguMan && (
              <div className="absolute -top-4 -left-4 z-30">
                <div className="bg-accent text-accent-foreground px-4 py-2 rounded-full shadow-lg flex items-center gap-2 font-medium scribble-underline">
                  <Sparkles size={16} />
                  <span className="text-sm uppercase tracking-wider">Latest Release</span>
                </div>
              </div>
            )}

            <div className="absolute inset-0 bg-primary rounded-3xl transform rotate-3 scale-105 opacity-20 group-hover:rotate-6 transition-transform duration-500" />

            {/* Scribble star accent near player */}
            <span className="scribble-shape scribble-star absolute -top-6 -right-2 w-5 h-5 opacity-50 rotate-20 z-20" style={{ animationDelay: "0.2s" }} aria-hidden="true" />
            <span className="scribble-shape scribble-burst absolute -bottom-8 -right-4 w-9 h-9 opacity-35 z-20" style={{ animationDelay: "0.4s" }} aria-hidden="true" />
            <span className="scribble-shape scribble-squiggle absolute -bottom-6 left-4 w-12 h-6 opacity-35 -rotate-6 z-20" style={{ animationDelay: "0.5s" }} aria-hidden="true" />

            {/* Spotify Embedded Player */}
            <div className="relative rounded-3xl overflow-hidden shadow-2xl bg-card">
              <iframe 
                src={currentSpotifyTrack}
                width="100%" 
                height="352" 
                frameBorder="0" 
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" 
                loading="lazy"
                className="w-full"
              />
            </div>

            {/* Track Info */}
            <div className="mt-8">
              <h3 className="font-serif text-3xl text-foreground font-bold">{currentTitle}</h3>
              <p className="font-sans text-secondary font-medium">Single • {currentYear}</p>
            </div>
          </motion.div>

          {/* Lyrics Card with Hover Translation */}
          <motion.div 
            key={`lyrics-${currentTitle}`}
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="mb-8 flex items-center justify-between">
              <h2 className="font-serif text-5xl text-foreground relative">
                <span className="scribble-circle-thin relative inline-block">{currentTitle}</span>
              </h2>
              <div className="bg-primary/10 px-4 py-2 rounded-full border border-primary/20">
                <span className="text-primary text-sm font-medium flex items-center gap-2">
                  <MusicIcon size={14} />
                  {isTranslated ? "Showing English Translation" : "Hover to translate to English"}
                </span>
              </div>
            </div>

            <div 
              className="bg-card p-8 rounded-3xl shadow-xl border border-primary/20 relative overflow-hidden max-h-[600px] overflow-y-auto custom-scrollbar cursor-crosshair"
              onMouseEnter={() => setIsTranslated(true)}
              onMouseLeave={() => setIsTranslated(false)}
            >
              <div className="space-y-4 font-sans leading-relaxed whitespace-pre-line relative min-h-[500px]">
                {/* Original Lyrics */}
                <motion.div 
                  className="absolute inset-0 px-8"
                  animate={{ opacity: isTranslated ? 0 : 1 }}
                  transition={{ duration: 0.3 }}
                >
                  {currentLyrics.original.map((line, index) => {
                    if (line === "") {
                      return <div key={index} className="h-4" />;
                    }

                    const translatedLine = currentLyrics.translation[index] ?? "";
                    const isSwahili = needsTranslation(line, translatedLine);

                    return (
                      <p
                        key={index}
                        className={
                          isSwahili
                            ? "text-primary font-medium italic"
                            : "text-foreground/90"
                        }
                      >
                        {line}
                      </p>
                    );
                  })}
                </motion.div>

                {/* Translated Lyrics */}
                <motion.div 
                  className="absolute inset-0 px-8"
                  animate={{ opacity: isTranslated ? 1 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  {currentLyrics.translation.map((line, index) => {
                    if (line === "") {
                      return <div key={index} className="h-4" />;
                    }

                    const originalLine = currentLyrics.original[index] ?? "";
                    const isSwahili = needsTranslation(originalLine, line);

                    return (
                      <p
                        key={index}
                        className={
                          isSwahili
                            ? "text-secondary font-medium italic"
                            : "text-foreground/90"
                        }
                      >
                        {line}
                      </p>
                    );
                  })}
                </motion.div>
              </div>

              {/* Gradient fade at bottom */}
              <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-card to-transparent pointer-events-none" />
            </div>

            {/* Scribble accents around lyrics card */}
            <span className="scribble-shape scribble-star absolute -top-4 right-8 w-4 h-4 opacity-50 -rotate-15 z-20" style={{ animationDelay: "0.3s" }} aria-hidden="true" />
            <span className="scribble-shape scribble-diamond absolute top-1/2 -right-3 w-6 h-6 opacity-40 rotate-12 z-20" style={{ animationDelay: "0.6s" }} aria-hidden="true" />
            <span className="scribble-shape scribble-cross absolute -bottom-5 left-8 w-5 h-5 opacity-40 rotate-20 z-20" style={{ animationDelay: "0.8s" }} aria-hidden="true" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}