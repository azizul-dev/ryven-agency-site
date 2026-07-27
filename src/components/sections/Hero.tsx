"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ChevronRight } from "lucide-react";

const heroImages = [
  {
    src: "/images/hero-bg.png",
    title: "HEADPHONES",
    label: "About the project",
    desc: "Mode is an audio range designed to provide optimal performance and comfort for every mode of use. The",
  },
  {
    src: "/images/hero-bg2.png",
    title: "ABOUT US",
    label: "About the project",
    desc: "Learn who we are and how we build brands that people remember.",
  },
  {
    src: "/images/hero-bg5.png",
    title: "LET'S BUILD",
    label: "About the project",
    desc: "Ready to start your next project? Let's create something great together.",
  },
];


const prevProject = "VISIONAID";
const nextProject = "DOG CHOW";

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

  function goToSlide(index: number) {
    setCurrentIndex(index);
  }

  useEffect(() => {
    const timer = setInterval(() => {
      goToNext();
    }, 4000);

    return () => clearInterval(timer);
  }, [currentIndex]);

  const currentImage = heroImages[currentIndex];

  return (
    <section className="relative w-full h-[100dvh] min-h-[600px] flex flex-col overflow-hidden bg-black">
 
      <Image
        key={currentImage.src}
        src={currentImage.src}
        alt={currentImage.title}
        fill
        priority
        sizes="100vw"
        className="object-cover object-top animate-fade-in"
      />
      <div className="absolute inset-0 bg-black/50" />

 
      <div className="relative z-10 flex-1 flex flex-col justify-center px-5 md:px-16">
        <div className="flex items-start justify-between gap-6">
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold text-white leading-tight">
            {currentImage.title}
          </h1>

 
          <div className="hidden sm:flex items-baseline gap-1 text-white shrink-0 mt-2">
            <span className="text-2xl md:text-4xl font-medium">
              0{currentIndex + 1}
            </span>
            <span className="text-gray-500 text-sm md:text-base">
              / {heroImages.length}
            </span>
          </div>
        </div>

        <div className="mt-4 md:mt-6 max-w-md">
          <p className="text-gray-300 text-sm leading-relaxed">
            <span className="text-white font-medium uppercase tracking-wide mr-1">
              {currentImage.label}
            </span>
            {currentImage.desc}
          </p>

          <button className="mt-6 flex items-center gap-3 text-white text-xs tracking-[0.15em] uppercase">
            <span className="w-9 h-9 rounded-full border border-white/30 flex items-center justify-center">
              <ChevronRight size={16} />
            </span>
            Show more
          </button>
        </div>
      </div>

 
      <div className="relative z-10 flex items-center justify-between px-5 md:px-16 py-5 border-t border-white/10">
        <button
          onClick={goToPrevious}
          className="flex items-center gap-3 text-white text-sm tracking-[0.1em] uppercase"
        >
          <span className="w-9 h-9 rounded-full border border-white/30 flex items-center justify-center">
            <ArrowLeft size={14} />
          </span>
          {prevProject}
        </button>

 
        <div className="flex items-center gap-2">
          {heroImages.map((image, index) => (
            <button
              key={image.src}
              onClick={() => goToSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
              className="p-1.5"
            >
              {index === currentIndex ? (
                <span className="w-2.5 h-2.5 rounded-full border border-white flex items-center justify-center">
                  <span className="w-1 h-1 rounded-full bg-white" />
                </span>
              ) : (
                <span className="w-1.5 h-1.5 rounded-full bg-white/40 block" />
              )}
            </button>
          ))}
        </div>

        <button
          onClick={goToNext}
          className="flex items-center gap-3 text-white text-sm tracking-[0.1em] uppercase"
        >
          {nextProject}
          <span className="w-9 h-9 rounded-full border border-white/30 flex items-center justify-center">
            <ArrowRight size={14} />
          </span>
        </button>
      </div>
    </section>
  );
}