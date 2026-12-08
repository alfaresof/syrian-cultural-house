import { useState, useCallback } from 'react';
import { Navbar } from '../components/Navbar';
import { HeroSection } from '../components/HeroSection';
import { IdentitySection } from '../components/IdentitySection';
import { MilestonesSection } from '../components/MilestonesSection';
import { ProjectsSection } from '../components/ProjectsSection';
import { PartnershipsSection } from '../components/PartnershipsSection';
import { RegistrationSection } from '../components/RegistrationSection';
import { Footer } from '../components/Footer';
import type { RegistrationType } from '../lib/types';

export function HomePage() {
  const [registrationType, setRegistrationType] =
    useState<RegistrationType>('interested');

  const handleSelectRegister = useCallback((type: RegistrationType) => {
    setRegistrationType(type);
    const el = document.getElementById('register');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#FCF8F2] text-[#231015]">
      <Navbar onSelectRegister={handleSelectRegister} />
      <main className="flex-1">
        <HeroSection onSelectRegister={handleSelectRegister} />
        <IdentitySection />
        <MilestonesSection />
        <ProjectsSection />
        <PartnershipsSection onSelectRegister={handleSelectRegister} />
        <RegistrationSection
          selectedType={registrationType}
          onChangeType={setRegistrationType}
        />
      </main>
      <Footer />
    </div>
  );
}
