"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";

const heroImages = [
  {
    src: "/images/hero-bg.png",
    title: "HEADPHONES",
    desc: "A closer look at how we shaped the identity and packaging for a new line of premium audio products.",
  },
  {
    src: "/images/hero-bg2.png",
    title: "ABOUT US",
    desc: "Learn who we are and how we build brands that people remember.",
  },
  {
    src: "/images/hero-bg3.png",
    title: "LET'S BUILD",
    desc: "Ready to start your next project? Let's create something great together.",
  },
];

export default function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0);

  function goToPrevious() {
    if (currentIndex === 0) {
      setCurrentIndex(heroImages.length - 1);
    } else {
      setCurrentIndex(currentIndex - 1);
    }
  }

  function goToNext() {
    if (currentIndex === heroImages.length - 1) {
      setCurrentIndex(0);
    } else {
      setCurrentIndex(currentIndex + 1);
    }
  }

 
  useEffect(() => {
    const timer = setInterval(() => {
      goToNext();
    }, 4000);

    return () => clearInterval(timer);
  }, [currentIndex]);

  const currentImage = heroImages[currentIndex];

  return (
    <section className="relative w-full h-[100dvh] min-h-[600px] md:h-[80vh] md:min-h-[500px] flex items-end overflow-hidden">
      <Image
        key={currentImage.src}
        src={currentImage.src}
        alt={currentImage.title}
        fill
        priority
        sizes="100vw"
        className="object-cover object-top animate-fade-in"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/20" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 md:px-10 pb-10 md:pb-16">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs tracking-[0.2em] text-gray-400 uppercase mb-2 md:mb-3">
              Featured Project
            </p>
            <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold text-white leading-tight">
              {currentImage.title}
            </h1>
            <p className="text-gray-300 text-sm md:text-base max-w-md mt-3">
              {currentImage.desc}
            </p>
          </div>
          <div className="flex items-center gap-3 md:gap-4">
            <span className="text-white text-base md:text-lg font-medium">
              0{currentIndex + 1}
            </span>
            <div className="flex items-center gap-2">
              <button
                onClick={goToPrevious}
                aria-label="Previous"
                className="w-8 h-8 md:w-9 md:h-9 flex items-center justify-center rounded-full border border-white/20 text-white hover:bg-white hover:text-black transition-colors"
              >
                <ArrowLeft size={14} className="md:hidden" />
                <ArrowLeft size={16} className="hidden md:block" />
              </button>
              <button
                onClick={goToNext}
                aria-label="Next"
                className="w-8 h-8 md:w-9 md:h-9 flex items-center justify-center rounded-full border border-white/20 text-white hover:bg-white hover:text-black transition-colors"
              >
                <ArrowRight size={14} className="md:hidden" />
                <ArrowRight size={16} className="hidden md:block" />
              </button>
            </div>
            <span className="w-8 md:w-10 h-[2px] bg-pink-500" />
          </div>
        </div>
      </div>
    </section>
  );
}
