import AboutAgency from "@/components/sections/AboutAgency";
import CtaBanner from "@/components/sections/CtaBanner";
import FeatureStrip from "@/components/sections/FeatureStrip";
import Hero from "@/components/sections/Hero";
import LatestDesigns from "@/components/sections/LatestDesigns";
import LatestPosts from "@/components/sections/LatestPosts";
import Services from "@/components/sections/Services";
import Testimonials from "@/components/sections/Testimonials";
  

 

export default function Home() {
  return (
    <div>
      <Hero/>
      <FeatureStrip/>
      <AboutAgency/>
      <Services/>
      <LatestDesigns/>
      <CtaBanner/>
      <Testimonials/>
      <LatestPosts/>
    </div>
  );
}
