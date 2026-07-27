import { Monitor, MousePointer2, Code } from "lucide-react";

const features = [
  {
    icon: Monitor,
    title: "How we work",
    desc: "Lorem ipsum dolor sit amet consectetur adipiscing",
  },
  {
    icon: MousePointer2,
    title: "What we do",
    desc: "Lorem ipsum dolor sit amet consectetur adipiscing",
  },
  {
    icon: Code,
    title: "Get a quote",
    desc: "Lorem ipsum dolor sit amet consectetur adipiscing",
  },
];

export default function FeatureStrip() {
  return (
    <section className="w-full bg-black border-t border-white/10">
      <div className="max-w-7xl mx-auto px-5 md:px-10">
        <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="flex items-start gap-4 py-6 sm:py-8 sm:px-6 first:sm:pl-0"
            >
              <feature.icon
                size={28}
                strokeWidth={1.2}
                className="text-white shrink-0 mt-1"
              />
              <div>
                <h3 className="text-white text-sm font-semibold tracking-wide uppercase mb-1">
                  {feature.title}
                </h3>
                <p className="text-gray-400 text-xs md:text-sm leading-relaxed">
                  {feature.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}