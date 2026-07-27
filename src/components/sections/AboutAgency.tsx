import Image from "next/image";

export default function AboutAgency() {
  return (
    <section className="w-full py-20 md:py-28 px-5 md:px-10 bg-[#141414]">
      <div className="max-w-7xl mx-auto">
        <div className="relative mb-10 md:mb-14">
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight">
            <span className="text-gray-500">WE ARE</span>
            <br />
            <span className="text-white">BLACK DSN</span>
            <br />
            <span className="text-white md:pl-24">AGENCY</span>
          </h2>
        </div>
 
        <div className="relative">
 
          <p className="hidden md:block absolute left-0 top-1/2 -translate-y-1/2 -rotate-90 origin-left text-xs tracking-[0.2em] text-gray-500 uppercase">
            About us
          </p>

          <div className="md:pl-16">
 
            <div className="relative w-full md:w-[65%] ml-auto h-[220px] md:h-[300px] rounded-2xl overflow-hidden">
              <Image
                src="/images/design-1.png"
                alt="Agency workspace"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-black/20" />
            </div>

 
            <div className="relative md:absolute md:left-40 md:top-[160px] w-full md:w-[320px] bg-[#1a1a1a] md:bg-[#1a1a1a]/95 rounded-xl p-6 mt-6 md:mt-0 z-10">
              <p className="text-gray-300 text-sm md:text-base text-center md:text-left leading-relaxed">
                We build and activate brands through cultural insight,
                strategic vision, and the power of emotion across every
                element of its expression.
              </p>
            </div>
 
            <div className="relative w-full h-[300px] md:h-[420px] rounded-2xl overflow-hidden mt-6">
              <Image
                
                src="/images/about-bg.png"
                alt="Team working"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-black/20" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}