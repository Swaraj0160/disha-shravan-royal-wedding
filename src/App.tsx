import { useState } from 'react';
import { OpeningCover } from './components/OpeningCover';
import { AudioController } from './components/AudioController';
import { HeroSection } from './components/HeroSection';
import { CoupleSection } from './components/CoupleSection';
import { CountdownSection } from './components/CountdownSection';
import { TimelineSection } from './components/TimelineSection';
import { GallerySection } from './components/GallerySection';
import { WishesSection } from './components/WishesSection';
import { RSVPSection } from './components/RSVPSection';
import { FamilySection } from './components/FamilySection';
import { VenueSection } from './components/VenueSection';
import { ReminderSection } from './components/ReminderSection';
import { Footer } from './components/Footer';
import { CustomCursor } from './components/ui/CustomCursor';

export function App() {
  const [hasOpened, setHasOpened] = useState(false);

  const handleOpenInvitation = () => {
    setHasOpened(true);
  };

  return (
    <div className="min-h-screen bg-[url('/images/backgroundimage.png')] bg-cover bg-cente text-[#FFFDF9] selection:bg-[#D4AF37]/35 selection:text-[#FFF8E7] relative overflow-x-hidden">
      {/* Fixed Full-Site Crimson Royal Background Texture */}
      <div 
        className="fixed inset-0 pointer-events-none -z-10 bg-cover bg-center bg-no-repeat opacity-95"
        style={{ backgroundImage: `url('/assets/images/backgroundimage.png')` }}
      />
      {/* Subtle Cinematic Vignette & Atmospheric Depth */}
      <div className="fixed inset-0 pointer-events-none -z-10 bg-radial-gradient from-transparent via-[#2D060F]/35 to-[#160207]/80" />

      {/* Desktop Luxury Magnetic Custom Cursor */}
      <CustomCursor />

      {/* 1. Opening Cover Experience (Wax seal envelope unsealing) */}
      <OpeningCover isOpen={hasOpened} onOpen={handleOpenInvitation} />

      {/* 2. Floating Background Audio Controller */}
      <AudioController autoPlayTrigger={hasOpened} />

      {/* 3. Main Wedding Invitation Content */}
      <main className="relative z-10">
        {/* Hero Section with Ganesha, Sanskrit Shloka & Couple Names */}
        <HeroSection />

        {/* Couple Profiles & Ancestral Blessings */}
        <CoupleSection />

        {/* Real-time Live Countdown */}
        <CountdownSection />

        {/* Auspicious Ceremony Events Timeline (Cinematic Ritual Chapters) */}
        <TimelineSection />

        {/* Editorial Photo Gallery with Lightbox Viewer */}
        <GallerySection />

        {/* Sweet Notes (Wishes Carousel) */}
        <WishesSection />

        {/* Interactive RSVP Section */}
        <RSVPSection />

        {/* Family, Best Compliments & Little Flowers */}
        <FamilySection />

        {/* Wedding Venues & Google Maps */}
        <VenueSection />

        {/* Save The Date / Google Calendar Reminder */}
        <ReminderSection />
      </main>

      {/* 4. Closing Footer */}
      <Footer />
    </div>
  );
}

export default App;
