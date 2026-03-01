import { HeroSection } from "@/components/landing/hero-section";
import { FeatureGrid } from "@/components/landing/feature-grid";
import { DemoSection } from "@/components/landing/demo-section";

export default function HomePage() {
  return (
    <div>
      <HeroSection />
      <FeatureGrid />
      <DemoSection />
    </div>
  );
}
