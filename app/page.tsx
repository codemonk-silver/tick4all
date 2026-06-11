import Hero from "@/components/home/Hero";
import FeaturedEvents from "@/components/home/FeaturedEvents";
import CategoryShowcase from "@/components/home/CategoryShowcase";
import TrendingEvents from "@/components/home/TrendingEvents";
import UpcomingEvents from "@/components/home/UpcomingEvents";
import HowItWorks from "@/components/home/HowItWorks";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import Testimonials from "@/components/home/Testimonials";
import CTASection from "@/components/home/CTASection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedEvents />
      <CategoryShowcase />
      <TrendingEvents />
      <UpcomingEvents />
      <HowItWorks />
      <WhyChooseUs />
      <Testimonials />
      <CTASection />
    </>
  );
}
