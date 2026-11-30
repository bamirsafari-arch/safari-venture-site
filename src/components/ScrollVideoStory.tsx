import { useState, useRef, useEffect } from "react";

const VIDEOS = [
  { src: "/src/assets/video2.mp4", title: "The Great Migration", desc: "Witness millions of wildebeest cross the Mara River." },
  { src: "/src/assets/video3.mp4", title: "The Big Cats", desc: "Track lions, leopards, and cheetahs in their natural habitat." },
  { src: "/src/assets/video4.mp4", title: "The African Sunset", desc: "End your day with a sundowner on the savannah." },
];

export function ScrollVideoStory() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  const handleVideoEnd = (index: number) => {
    if (index === currentIndex) {
      const nextIndex = (currentIndex + 1) % VIDEOS.length;
      setCurrentIndex(nextIndex);
    }
  };

  useEffect(() => {
    const currentVideo = videoRefs.current[currentIndex];
    if (currentVideo) {
      currentVideo.currentTime = 0;
      currentVideo.play().catch((e) => console.log("Autoplay prevented:", e));
    }
  }, [currentIndex]);

  return (
    <section id="story" className="relative h-screen w-full overflow-hidden bg-black">
      {VIDEOS.map((video, index) => (
        <div 
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${index === currentIndex ? "opacity-100 z-10" : "opacity-0 z-0"}`}
        >
          <video 
            // FIXED: Added curly braces to make the ref callback return void
            ref={(el) => { videoRefs.current[index] = el; }}
            src={video.src} 
            muted 
            playsInline
            onEnded={() => handleVideoEnd(index)}
            className="w-full h-full object-cover"
            preload={index === 0 ? "auto" : "none"}
          />
          <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent" />
          
          <div className="absolute inset-x-0 bottom-24 text-center text-white px-6">
            <h2 className="text-4xl md:text-6xl font-display font-bold mb-4">{video.title}</h2>
            <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto">{video.desc}</p>
          </div>
        </div>
      ))}
      
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-20">
        {VIDEOS.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentIndex(idx)}
            className={`h-1.5 rounded-full transition-all ${idx === currentIndex ? "bg-[#C6A15B] w-12" : "bg-white/30 w-4"}`}
          />
        ))}
      </div>
    </section>
  );
}