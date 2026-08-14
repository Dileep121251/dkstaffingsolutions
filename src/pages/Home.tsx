import { useEffect } from 'react';
import AOS from 'aos';
import HeroSection from '../components/home/HeroSection';
import ServicesPreview from '../components/home/ServicesPreview';
import WhyChooseUs from '../components/home/WhyChooseUs';
import CareerVisualStrip from '../components/home/CareerVisualStrip';
import IndustriesSection from '../components/home/IndustriesSection';
import TestimonialsSection from '../components/home/TestimonialsSection';
import CTASection from '../components/home/CTASection';

export default function Home() {
  useEffect(() => {
    AOS.refresh();
  }, []);

  return (
    <>
      <HeroSection />
      <ServicesPreview />
      <CareerVisualStrip />
      <WhyChooseUs />
      <IndustriesSection />
      <TestimonialsSection />
      <CTASection />
    </>
  );
}
