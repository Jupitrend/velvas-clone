import { TopBar } from "@/components/TopBar";
import { MainNav } from "@/components/MainNav";
import { HeroSlider } from "@/components/HeroSlider";
import { AboutSection } from "@/components/AboutSection";
import { ServicesSection } from "@/components/ServicesSection";
import { ReviewsSection } from "@/components/ReviewsSection";
import { GallerySection } from "@/components/GallerySection";
import { BlogSection } from "@/components/BlogSection";
import { SiteFooter } from "@/components/SiteFooter";
import { WhatsAppButton } from "@/components/WhatsAppButton";

export default function Home() {
  return (
    <div id="safirPage">
      <header>
        <TopBar />
        <MainNav />
      </header>
      <div id="home">
        <HeroSlider />
        <AboutSection />
        <ServicesSection />
        <ReviewsSection />
        <GallerySection />
        <BlogSection />
      </div>
      <SiteFooter />
      <WhatsAppButton />
    </div>
  );
}
