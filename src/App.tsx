import {useCallback, useState} from 'react';
import {BrandProvider} from './context/BrandContext';
import {CinematicIntro} from './components/CinematicIntro';
import {Navbar} from './components/Navbar';
import {HeroSection} from './components/HeroSection';
import {AboutAndFeatured} from './components/AboutAndFeatured';
import {ServicesSection} from './components/ServicesSection';
import {OffersAndPackages} from './components/OffersAndPackages';
import {TeamAndTransformations} from './components/TeamAndTransformations';
import {GalleryAndMedia} from './components/GalleryAndMedia';
import {TestimonialsAndFaq} from './components/TestimonialsAndFaq';
import {BookingSection} from './components/BookingSection';
import {ContactAndLocation} from './components/ContactAndLocation';
import {Footer} from './components/Footer';
import {FloatingWhatsApp} from './components/FloatingWhatsApp';
import {StudioSetupModal} from './components/StudioSetupModal';
import {SALON_SERVICES, SalonService} from './data/salonData';

function SalonAppContent() {
  const [showIntro, setShowIntro] = useState(true);
  const [selectedServiceDetail, setSelectedServiceDetail] = useState<SalonService | null>(
    null,
  );
  const [bookingServiceId, setBookingServiceId] = useState(SALON_SERVICES[0].id);
  const [bookingSpecialistId, setBookingSpecialistId] = useState('any');
  const [bookingOfferCode, setBookingOfferCode] = useState('');
  const [bookingNote, setBookingNote] = useState('');

  const scrollToSection = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  }, []);

  const handleBookClick = useCallback(() => {
    scrollToSection('booking');
  }, [scrollToSection]);

  const handleBookService = useCallback(
    (serviceId: string) => {
      setBookingServiceId(serviceId);
      setBookingNote('');
      scrollToSection('booking');
    },
    [scrollToSection],
  );

  const handleBookWithOffer = useCallback(
    (serviceId: string, offerCode: string) => {
      setBookingServiceId(serviceId);
      setBookingOfferCode(offerCode);
      scrollToSection('booking');
    },
    [scrollToSection],
  );

  const handleBookPackage = useCallback(
    (serviceId: string, packageName: string) => {
      setBookingServiceId(serviceId);
      setBookingNote(`Package reservation requested: ${packageName}`);
      scrollToSection('booking');
    },
    [scrollToSection],
  );

  const handleBookWithSpecialist = useCallback(
    (specialistId: string) => {
      setBookingSpecialistId(specialistId);
      scrollToSection('booking');
    },
    [scrollToSection],
  );

  return (
    <div className="min-h-screen bg-[#FCF9F4] text-[#1C161A]">
      <CinematicIntro visible={showIntro} onComplete={() => setShowIntro(false)} />

      <Navbar onBookClick={handleBookClick} />

      <main>
        <HeroSection
          onBookClick={handleBookClick}
          onViewServices={() => scrollToSection('services')}
        />

        <AboutAndFeatured
          onSelectServiceDetail={setSelectedServiceDetail}
          onBookService={handleBookService}
        />

        <ServicesSection
          onBookService={handleBookService}
          selectedDetail={selectedServiceDetail}
          onSelectDetail={setSelectedServiceDetail}
        />

        <OffersAndPackages
          onBookWithOffer={handleBookWithOffer}
          onBookPackage={handleBookPackage}
        />

        <TeamAndTransformations onBookWithSpecialist={handleBookWithSpecialist} />

        <GalleryAndMedia onBookClick={handleBookClick} />

        <TestimonialsAndFaq />

        <BookingSection
          preselectedServiceId={bookingServiceId}
          preselectedSpecialistId={bookingSpecialistId}
          preselectedOfferCode={bookingOfferCode}
          preselectedNote={bookingNote}
        />

        <ContactAndLocation />
      </main>

      <Footer onReplayIntro={() => setShowIntro(true)} />

      <FloatingWhatsApp />

      <StudioSetupModal />
    </div>
  );
}

export default function App() {
  return (
    <BrandProvider>
      <SalonAppContent />
    </BrandProvider>
  );
}
