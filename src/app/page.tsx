import AboutAgency from "@/components/sections/AboutAgency";
import FeatureStrip from "@/components/sections/FeatureStrip";
import Hero from "@/components/sections/Hero";
import LatestDesigns from "@/components/sections/LatestDesigns";
import Services from "@/components/sections/Services";
  

 

export default function Home() {
  return (
    <div>
      <Hero/>
      <FeatureStrip/>
      <AboutAgency/>
      <Services/>
      <LatestDesigns/>
    </div>
  );
}
