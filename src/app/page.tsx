import Navbar from "@/components/sections/Navbar";
import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import StatsSection from "@/components/sections/StatsSection";
import AmbianceSection from "@/components/sections/AmbianceSection";
import SignatureDishes from "@/components/sections/SignatureDishes";
import MenuPreview from "@/components/sections/MenuPreview";
import DrinksSection from "@/components/sections/DrinksSection";
import GallerySection from "@/components/sections/GallerySection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import EventsSection from "@/components/sections/EventsSection";
import LocationSection from "@/components/sections/LocationSection";
import ReservationsSection from "@/components/sections/ReservationsSection";
import ContactSection from "@/components/sections/ContactSection";
import FooterSection from "@/components/sections/FooterSection";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <StatsSection />
        <AmbianceSection />
        <SignatureDishes />
        <MenuPreview />
        <DrinksSection />
        <GallerySection />
        <TestimonialsSection />
        <WhyChooseUs />
        <EventsSection />
        <LocationSection />
        <ReservationsSection />
        <ContactSection />
      </main>
      <FooterSection />
    </>
  );
}
