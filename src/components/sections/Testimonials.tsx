import React from "react";
import Image from "next/image";

interface Testimonial {
  id: number;
  text: string;
  name: string;
  role: string;
  avatar: string;
}

const testimonialsData: Testimonial[] = [
  {
    id: 1,
    text: "This theme is awesome and the designer is very helpful. I had a few questions purchase. He/She helped me with all the doubts. Also, they provide quick support. Thank you so much for a beautiful theme ",
    name: "MTL Graphic",
    role: "Graphic Design",
    avatar:
      "https://plus.unsplash.com/premium_photo-1671656349218-5218444643d8?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8dXNlciUyMGF2dGFyfGVufDB8fDB8fHww",
  },
  {
    id: 2,
    text: "This theme is awesome and the designer is very helpful. I had a few questions purchase. He/She helped me with all the doubts. Also, they provide quick support. Thank you so much for a beautiful theme",
    name: "Jeremy Smith",
    role: "Creative Studio Head",
    avatar:
      "https://images.unsplash.com/photo-1654110455429-cf322b40a906?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8dXNlciUyMGF2dGFyfGVufDB8fDB8fHww",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-[#121212] text-white py-16 px-4 md:px-8 lg:px-16 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-2.5 h-2.5 bg-white rounded-full inline-block" />
              <span className="text-xs uppercase tracking-[0.2em] text-gray-400 font-medium">
                TESTIMONIALS
              </span>
            </div>
            <h2 className="text-3xl lg:text-5xl tracking-tight uppercase leading-tight">
              WHAT PEOPLE{" "}
              <span className="font-bold text-4xl text-white">
                ARE <br /> SAYING
              </span>{" "}
              <br className="hidden sm:inline" />
            </h2>
          </div>
          <div>
            <button className="flex items-center gap-3 bg-[#1e1e1e] hover:bg-[#282828] text-white text-xs tracking-wider uppercase font-semibold py-3 px-6 rounded-full transition-all duration-300 border border-neutral-800">
              <span className="text-gray-400 text-sm">&rsaquo;</span>
              <span>GET STARTED NOW</span>
            </button>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonialsData.map((item) => (
            <div
              key={item.id}
              className="bg-[#181818]/60 border border-neutral-800/80 rounded-lg p-6 md:p-8 flex flex-col justify-between backdrop-blur-sm shadow-xl"
            >
              <p className="text-gray-300 text-sm leading-relaxed mb-8">
                {item.text}
              </p>
              <div className="pt-6 border-t border-neutral-800/80 flex items-center gap-4">
                <div className="relative w-12 h-12 rounded-full overflow-hidden flex-shrink-0 bg-neutral-700">
                  <Image
                    src={item.avatar}
                    alt={item.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <h4 className="font-semibold text-sm text-white">
                    {item.name}
                  </h4>
                  <p className="text-xs text-gray-400 mt-0.5">{item.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="flex items-center justify-center gap-2 mt-12">
          <span className="w-6 h-1 bg-white rounded-full"></span>
          <span className="w-1.5 h-1.5 bg-neutral-600 rounded-full"></span>
          <span className="w-1.5 h-1.5 bg-neutral-600 rounded-full"></span>
        </div>
      </div>
    </section>
  );
}
