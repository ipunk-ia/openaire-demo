import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { About } from '@/components/About';
import { MenuHighlights } from '@/components/MenuHighlights';
import { Hours } from '@/components/Hours';
import { EventsPromo } from '@/components/EventsPromo';
import { BookingForm } from '@/components/BookingForm';
import { AtmosphereGallery } from '@/components/AtmosphereGallery';
import { Market } from '@/components/Market';
import { Testimonials } from '@/components/Testimonials';
import { VisitLocation } from '@/components/VisitLocation';
import { Footer } from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <MenuHighlights />
        <Hours />
        <EventsPromo />
        <BookingForm />
        <AtmosphereGallery />
        <Market />
        <Testimonials />
        <VisitLocation />
      </main>
      <Footer />
    </>
  );
}
