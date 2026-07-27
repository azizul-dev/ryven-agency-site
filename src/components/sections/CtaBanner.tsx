import React from "react";
import Image from "next/image";

export default function CtaBanner() {
  return (
    <section className="w-full px-4 sm:px-8 lg:px-16 py-12 bg-[#121212]">
      <div className="max-w-6xl mx-auto relative rounded-3xl overflow-hidden border border-neutral-800/80 shadow-2xl min-h-[300px] flex items-center">
        <Image
          src="/images/cta-bg.png"
          alt="Photography equipment"
          fill
          priority
          className="object-cover object-center scale-105 transition-transform duration-700 hover:scale-100"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-black/40" />

        <div className="relative z-10 px-6 sm:px-12 md:px-16 py-12 flex flex-col md:flex-row md:items-center justify-between gap-8 w-full">
          <div className="max-w-xl space-y-3">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-white rounded-full inline-block animate-pulse" />
              <span className="text-xs uppercase tracking-[0.2em] text-gray-400 font-medium">
                LET'S CONNECT
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white tracking-tight uppercase leading-tight md:leading-snug">
              Need help with professional <br className="hidden sm:inline" />
              photography?{" "}
              <span className="text-gray-300 font-normal">
                Let's work together!
              </span>
            </h2>
          </div>
          <div className="flex-shrink-0">
            <a
              href="/contact"
              className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full border border-white/30 bg-white/5 backdrop-blur-md text-white text-xs font-semibold uppercase tracking-wider hover:bg-white hover:text-black hover:border-white transition-all duration-300 ease-in-out group shadow-lg"
            >
              <span>Get In Touch</span>
              <span className="text-sm transition-transform duration-300 group-hover:translate-x-1">
                &rarr;
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
