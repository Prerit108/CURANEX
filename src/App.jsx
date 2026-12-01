import React, { useState } from 'react';
import Header from './components/Header';
import HomePage from './components/HomePage';
import HeroBanner from './components/HeroBanner';
import PromoHighlights from './components/PromoHighlights';
import LiveOpdDemo from './components/LiveOpdDemo';
import SpecialtiesGrid from './components/SpecialtiesGrid';
import TrustedHospitals from './components/TrustedHospitals';
import HowItWorks from './components/HowItWorks';
import WhyChooseUs from './components/WhyChooseUs';
import DoctorGrowthB2B from './components/DoctorGrowthB2B';
import FaqSection from './components/FaqSection';
import Footer from './components/Footer';
import MobileTabBar from './components/MobileTabBar';
import AarohiModal from './components/AarohiModal';
import TrackVisitModal from './components/TrackVisitModal';
import BookingModal from './components/BookingModal';
import AuthModal from './components/AuthModal';
import { HOSPITALS } from './data/mockData';

export default function App() {
  const [activePage, setActivePage] = useState('home'); // 'home' | 'landing'
  const [selectedCity, setSelectedCity] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileActiveTab, setMobileActiveTab] = useState('home');

  // Modals state
  const [isAarohiOpen, setIsAarohiOpen] = useState(false);
  const [isTrackModalOpen, setIsTrackModalOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [bookingModalState, setBookingModalState] = useState({
    isOpen: false,
    hospital: null,
  });

  // User state
  const [userPhone, setUserPhone] = useState(null);

  // Page & section navigation
  const handleNavigatePage = (page) => {
    setActivePage(page);
    setMobileActiveTab(page === 'home' ? 'home' : 'doctors');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateSection = (sectionId) => {
    setActivePage('landing');
    setTimeout(() => {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 60);
  };

  // Handlers
  const handleOpenBooking = (hospital) => {
    setBookingModalState({
      isOpen: true,
      hospital: hospital || HOSPITALS[0],
    });
  };

  const handleSelectBookingType = () => {
    setBookingModalState({
      isOpen: true,
      hospital: HOSPITALS[0],
    });
  };

  const handleSelectSpecialty = (specialty) => {
    setSearchQuery(specialty.name);
    handleNavigateSection('hospitals');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans selection:bg-blue-600 selection:text-white">
      
      {/* Primary Header */}
      <Header
        activePage={activePage}
        onNavigatePage={handleNavigatePage}
        onNavigateSection={handleNavigateSection}
        selectedCity={selectedCity}
        setSelectedCity={setSelectedCity}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onOpenTrackModal={() => setIsTrackModalOpen(true)}
        onOpenAarohiModal={() => setIsAarohiOpen(true)}
        onOpenAuthModal={() => setIsAuthOpen(true)}
        userPhone={userPhone}
        onLogout={() => setUserPhone(null)}
      />

      <main className="flex-1 w-full">
        {activePage === 'home' ? (
          <HomePage
            onExplorePlatform={() => handleNavigatePage('landing')}
            onNavigateSection={handleNavigateSection}
            onOpenTrackModal={() => setIsTrackModalOpen(true)}
            onOpenAarohiModal={() => setIsAarohiOpen(true)}
            onOpenAuthModal={() => setIsAuthOpen(true)}
            onBookDefault={() => handleOpenBooking(HOSPITALS[0])}
          />
        ) : (
          <>
            {/* Hero Section with Carousel & Floating OPD Card */}
            <HeroBanner
              onOpenTrackModal={() => setIsTrackModalOpen(true)}
              onOpenAarohiModal={() => setIsAarohiOpen(true)}
              onSelectBookingType={handleSelectBookingType}
            />

            {/* Promo Highlights & Partner Hospital ticker */}
            <PromoHighlights
              onOpenTrackModal={() => setIsTrackModalOpen(true)}
              onOpenAarohiModal={() => setIsAarohiOpen(true)}
              onSelectHospital={handleOpenBooking}
            />

            {/* Live OPD Queue Simulator Console */}
            <LiveOpdDemo
              onOpenTrackModal={() => setIsTrackModalOpen(true)}
              onSelectHospital={handleOpenBooking}
            />

            {/* Most Searched Specialties */}
            <SpecialtiesGrid
              onSelectSpecialty={handleSelectSpecialty}
            />

            {/* Trusted Hospitals Directory with Live OPD Status */}
            <TrustedHospitals
              selectedCity={selectedCity}
              onSelectHospital={handleOpenBooking}
              onBookVisit={handleOpenBooking}
            />

            {/* How to Book a Consultation Step-by-Step */}
            <HowItWorks />

            {/* Why Choose Us & Patient Testimonials */}
            <WhyChooseUs />

            {/* For Doctors & Hospitals: B2B Growth Platform */}
            <DoctorGrowthB2B />

            {/* Frequently Asked Questions */}
            <FaqSection />
          </>
        )}
      </main>

      {/* Footer */}
      <Footer
        onNavigatePage={handleNavigatePage}
        onNavigateSection={handleNavigateSection}
        onOpenTrackModal={() => setIsTrackModalOpen(true)}
        onOpenAarohiModal={() => setIsAarohiOpen(true)}
      />

      {/* Mobile Sticky Tab Bar */}
      <MobileTabBar
        activeTab={mobileActiveTab}
        setActiveTab={setMobileActiveTab}
        onNavigatePage={handleNavigatePage}
        onNavigateSection={handleNavigateSection}
        onOpenTrackModal={() => setIsTrackModalOpen(true)}
        onOpenAarohiModal={() => setIsAarohiOpen(true)}
      />

      {/* Modals */}
      <AarohiModal
        isOpen={isAarohiOpen}
        onClose={() => setIsAarohiOpen(false)}
      />

      <TrackVisitModal
        isOpen={isTrackModalOpen}
        onClose={() => setIsTrackModalOpen(false)}
      />

      <BookingModal
        isOpen={bookingModalState.isOpen}
        hospital={bookingModalState.hospital}
        onClose={() => setBookingModalState({ isOpen: false, hospital: null })}
        onConfirmBooking={(confirmation) => {
          console.log('Booking Confirmed:', confirmation);
        }}
      />

      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onLoginSuccess={(phone) => setUserPhone(phone)}
      />

    </div>
  );
}
