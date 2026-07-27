import Link from "next/link";
import { Lightbulb, Layers, PenTool, Check, ArrowRight } from "lucide-react";
import Image from "next/image";

const services = [
  {
    id: 1,
    icon: Lightbulb,
    title: "Digital Products",
    description:
      "Web design encompasses many different skills and disciplines in the production of all web.",
  },
  {
    id: 2,
    icon: Layers,
    title: "Web Development",
    description:
      "Web design encompasses many different skills and disciplines in the production of all web.",
  },
  {
    id: 3,
    icon: PenTool,
    title: "UI-UX Design",
    description:
      "Web design encompasses many different skills and disciplines in the production of all web.",
  },
];

const checklistItems = [
  "Beautiful and easy to understand UI",
  "Theme advantages are pixel perfect design",
  "Present your services with flexible",
];

export default function Services() {
  return (
    <section className="w-full bg-black py-16 px-5 md:py-24 md:px-10">
      <div className="max-w-7xl mx-auto">
 
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10 md:mb-14">
          <div>
            <p className="flex items-center gap-2 text-xs tracking-[0.2em] text-gray-400 uppercase mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-white" />
              Advantages
            </p>
            <h2 className="text-2xl md:text-4xl  text-white leading-[1.15]">
              LET&apos;S CHECK <span className=" font-bold text-4xl">OUR  <br />
              SERVICES</span>
             
            </h2>
          </div>

          <Link
            href="/services"
            className="hidden md:flex items-center gap-3 text-sm text-white shrink-0 group"
          >
            <span className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center transition-colors group-hover:bg-white/20">
              <ArrowRight size={14} />
            </span>
            <span className="tracking-[0.15em] uppercase text-xs">
              View all services
            </span>
          </Link>
        </div>

 
        <div className="grid grid-cols-1 md:grid-cols-3 md:items-start gap-3 mb-14 md:mb-20">
          {services.map((service, index) => (
            <div
              key={service.id}
              className={`p-8 border border-white/10 transition-all duration-300 hover:bg-white/[0.03] hover:border-white/20 hover:-translate-y-1
               ${index === 0 ? "md:mt-0" : ""}
               ${index === 1 ? "md:mt-10" : ""}
               ${index === 2 ? "md:mt-20" : ""}
              `}
            >
              <service.icon
                size={26}
                strokeWidth={1.2}
                className="text-white mb-6"
              />
              <h3 className="text-white font-semibold text-base mb-3 tracking-wide uppercase">
                {service.title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                {service.description}
              </p>
              <Link
                href="#"
                className="inline-flex items-center gap-2 text-xs text-white tracking-[0.15em] uppercase hover:opacity-70 transition-opacity"
              >
                Learn more
                <ArrowRight size={12} />
              </Link>
            </div>
          ))}
        </div>
 
        <div className="grid grid-cols-1 md:grid-cols-2 md:items-start gap-6 md:gap-3 md:rounded-2xl md:overflow-hidden">
          <div className="relative w-full h-[320px] sm:h-[400px] md:h-[600px] rounded-2xl overflow-hidden">
            <Image
              src="/images/3.png"
              alt="Product showcase"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          <div className="bg-neutral-900 p-6 sm:p-8 md:p-12 flex flex-col justify-center">
            <p className="flex items-center gap-2 text-xs tracking-[0.2em] text-gray-400 uppercase mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-white" />
              Technology
            </p>
            <h2 className="text-2xl md:text-3xl font-bold text-white leading-snug mb-4">
              HOW IS YOUR <span ><br />VISUAL</span> <span className=" text-4xl font-bold">IDENTITY?</span>
            </h2>
            <p className="text-gray-400 text-sm leading-relaxed mb-6 max-w-md">
              Excepteur sint occaecat cupidatat non proident, sunt in culpa
              qui officia deserunt mollit laborum. Sed ut perspiciatis unde
              omnis iste natus sit. Excepteur sint occaecat cupidatat non
              proident, sunt in culpa qui officia deserunt
            </p>

            <div className="flex flex-col gap-3 mb-8">
              {checklistItems.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 bg-white/[0.05] rounded-lg px-4 py-3"
                >
                  <Check size={16} className="text-white shrink-0" />
                  <span className="text-gray-300 text-sm">{item}</span>
                </div>
              ))}
            </div>

            <Link
              href="#"
              className="inline-flex items-center gap-3 text-white text-sm w-fit group"
            >
              <span className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center transition-colors group-hover:bg-white/20">
                <ArrowRight size={14} />
              </span>
              <span className="tracking-wide uppercase text-xs">
                Learn more
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}