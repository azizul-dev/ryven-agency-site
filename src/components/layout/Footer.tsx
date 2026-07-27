import Link from "next/link";
import React from "react";

interface ClientLogo {
  id: number;
  name: string;
}

const clientLogosData: ClientLogo[] = [
  { id: 1, name: "Microsoft" },
  { id: 2, name: "Xiaomi" },
  { id: 3, name: "Lenovo" },
  { id: 4, name: "Booking.com" },
  { id: 5, name: "PayPal" },
  { id: 6, name: "Python" },
  { id: 7, name: "Microsoft" },
  { id: 8, name: "Booking.com" },
];

export default function Footer() {
  return (
    <footer className="w-full bg-[#121212] text-white pt-20 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 md:px-8 lg:px-16 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-16">
          <div className="lg:col-span-4">
            <h3 className="text-sm md:text-base font-bold tracking-[0.2em] text-gray-300 uppercase leading-relaxed max-w-xs">
              YEARS OF <br />
              DIGITAL EXPERIENCE
            </h3>
          </div>
          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 border-t border-l border-neutral-800">
            {clientLogosData.map((client) => (
              <div
                key={client.id}
                className="border-r border-b border-neutral-800 h-28 flex items-center justify-center p-6 bg-[#151515]/30 hover:bg-[#1a1a1a] transition-colors"
              >
                <span className="text-gray-400 font-bold text-lg hover:text-white transition-colors tracking-wide">
                  {client.name}
                </span>
              </div>
            ))}
          </div>

        </div>
      </div>
      <div className="relative w-full bg-[#0d0d0d] pt-20 pb-10">
        <div className="absolute top-0 left-0 right-0 w-full overflow-hidden leading-none -translate-y-[99%]">
          <svg
            className="relative block w-full h-[60px] sm:h-[100px] md:h-[140px]"
            viewBox="0 0 1200 120"
            preserveAspectRatio="none"
          >
            <path
              d="M0,0 C150,90 350,-40 500,60 C650,140 900,10 1200,40 L1200,120 L0,120 Z"
              fill="#0d0d0d"
            ></path>
          </svg>
        </div>
        <div className="max-w-6xl mx-auto px-4 md:px-8 lg:px-16 relative z-10">  
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6 mb-12">
            <div className="flex items-center gap-3">
              <Link
                href="#"
                aria-label="Facebook"
                className="w-10 h-10 rounded-full bg-[#181818] border border-neutral-800 flex items-center justify-center text-xs text-gray-300 hover:text-white hover:bg-neutral-800 transition-all"
              >
                f
              </Link>
              <Link
                href="#"
                aria-label="Twitter"
                className="w-10 h-10 rounded-full bg-[#181818] border border-neutral-800 flex items-center justify-center text-xs text-gray-300 hover:text-white hover:bg-neutral-800 transition-all"
              >
                &#9654;
              </Link>
            </div>  
            <div>
              <a
                href="/contact"
                className="text-[11px] font-bold tracking-[0.25em] text-gray-400 hover:text-white uppercase transition-colors"
              >
                CONTACT
              </a>
            </div>
          </div>
          <div className="pt-8 border-t border-neutral-800/60 text-center">
            <p className="text-gray-500 text-xs tracking-wider">
              &copy; {new Date().getFullYear()} Digital Agency Designed by DSN Grid
            </p>
          </div>

        </div>
      </div>
    </footer>
  );
}