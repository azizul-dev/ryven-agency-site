"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";

type DesignItem = {
  id: string;
  title: string;
  category: string;
  image: string;
};

const designs: DesignItem[] = [
  {
    id: "1",
    title: "Headphones",
    category: "Production",
    image: "/images/design1.png",
  },
  {
    id: "2",
    title: "Dog Chow",
    category: "Photography & Production",
    image: "/images/design2.png",
  },
  {
    id: "3",
    title: "Open Run",
    category: "Production",
    image: "/images/design3.png",
  },
];

export default function LatestDesigns() {
  return (
    <section className="w-full bg-[#0a0a0a] py-16 sm:py-24 px-5 sm:px-8 md:px-12">
      <div className="max-w-7xl mx-auto">
 
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-start justify-between mb-12 sm:mb-16"
        >
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-white" />
              <p className="text-[11px] tracking-[0.25em] text-zinc-400 uppercase">
                Our Work
              </p>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl leading-[1.1] text-white">
              <span className="font-normal text-zinc-300">OUR LATEST</span>
              <br />
              <span className="font-bold">AWESOME DESIGNS</span>
            </h2>
          </div>

          <Link
            href="/portfolio"
            className="group hidden sm:flex items-center gap-3 shrink-0 mt-2"
          >
            <span className="flex items-center justify-center w-9 h-9 rounded-full bg-white text-black transition-transform duration-300 group-hover:rotate-45">
              <ArrowRight size={16} strokeWidth={2.5} />
            </span>
            <span className="text-xs tracking-[0.15em] text-zinc-400 uppercase group-hover:text-white transition-colors">
              View All Work
            </span>
          </Link>
        </motion.div>

     
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 ">
          {designs.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.12 }}
              className="group border border-gray-800 p-4 rounded-md"
            >
              <div className="relative w-full  aspect-[4/5] rounded-2xl overflow-hidden mb-5 bg-zinc-900">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>

              <p className="text-[11px] text-zinc-500 uppercase tracking-wider mb-1.5">
                {item.category}
              </p>
              <h3 className="text-white font-semibold text-lg mb-3 tracking-tight">
                {item.title.toUpperCase()}
              </h3>

              <Link
                href={`/portfolio/${item.id}`}
                className="inline-flex items-center gap-1.5 text-xs text-zinc-500 group-hover:text-white transition-colors duration-300"
              >
                <span className="w-1 h-1 rounded-full bg-zinc-600 group-hover:bg-white transition-colors duration-300" />
                <span className="border-b border-transparent group-hover:border-white/40 pb-0.5">
                  View Case
                </span>
                <ArrowUpRight
                  size={12}
                  className="opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300"
                />
              </Link>
            </motion.div>
          ))}
        </div>

 
        <div className="hidden sm:flex items-center justify-between mt-16">
          <button
            aria-label="Previous"
            className="w-10 h-10 rounded-full border border-zinc-800 flex items-center justify-center text-zinc-500 hover:text-white hover:border-zinc-600 transition-colors"
          >
            <ArrowRight size={14} className="rotate-180" />
          </button>

          <div className="flex items-center gap-2">
            {designs.map((_, i) => (
              <span
                key={i}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === 0 ? "w-6 bg-white" : "w-1.5 bg-zinc-700"
                }`}
              />
            ))}
          </div>

          <button
            aria-label="Next"
            className="w-10 h-10 rounded-full border border-zinc-800 flex items-center justify-center text-zinc-500 hover:text-white hover:border-zinc-600 transition-colors"
          >
            <ArrowRight size={14} />
          </button>
        </div>
      </div>
    </section>
  );
}