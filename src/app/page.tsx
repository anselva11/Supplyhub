import HeroSection from "@/components/home/HeroSection";
import CategorySection from "@/components/home/CategorySection";
import FeaturesSection from "@/components/home/FeaturesSection";
import FeaturedSection from "@/components/home/FeaturedSection";
import RfqWorkflowSection from "@/components/home/RfqWorkflowSection";
import AiRecommendationSection from "@/components/home/AiRecommendationSection";
import LogisticsAndMoreSection from "@/components/home/LogisticsAndMoreSection";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <HeroSection />
      <CategorySection />
      <FeaturesSection />
      <FeaturedSection />
      <RfqWorkflowSection />
      <AiRecommendationSection />
      <LogisticsAndMoreSection />
    </div>
  );
}
