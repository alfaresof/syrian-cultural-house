import { useState, useCallback } from 'react';
import { Navbar } from '../components/Navbar';
import { HeroSection } from '../components/HeroSection';
import { IdentitySection } from '../components/IdentitySection';
import { MilestonesSection } from '../components/MilestonesSection';
import { ProjectsSection } from '../components/ProjectsSection';
import { PartnershipsSection } from '../components/PartnershipsSection';
import { RegistrationSection } from '../components/RegistrationSection';
import { Footer } from '../components/Footer';
import type { ParticipationStyle, RegistrationType } from '../lib/types';

export function HomePage() {
  const [registrationType, setRegistrationType] =
    useState<RegistrationType>('interested');
  const [selectedProject, setSelectedProject] = useState<string | null>(null);
  const [participationStyle, setParticipationStyle] =
    useState<ParticipationStyle>('events');

  const scrollToRegister = useCallback(() => {
    const el = document.getElementById('register');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleSelectRegister = useCallback(
    (type: RegistrationType) => {
      setRegistrationType(type);
      if (type === 'initiative_owner') {
        setSelectedProject(null);
      }
      scrollToRegister();
    },
    [scrollToRegister],
  );

  const handleRegisterProjectInterest = useCallback(
    (projectLabel: string) => {
      setRegistrationType('interested');
      setSelectedProject(projectLabel);
      setParticipationStyle('general');
      scrollToRegister();
    },
    [scrollToRegister],
  );

  const handleSelectPartnership = useCallback(
    (partnershipType: string) => {
      setRegistrationType('interested');
      setSelectedProject(partnershipType);
      setParticipationStyle('partnership');
      scrollToRegister();
    },
    [scrollToRegister],
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#FCF8F2] text-[#211014]">
      <Navbar onSelectRegister={handleSelectRegister} />
      <main className="flex-1">
        <HeroSection onSelectRegister={handleSelectRegister} />
        <IdentitySection />
        <MilestonesSection />
        <ProjectsSection
          onRegisterProjectInterest={handleRegisterProjectInterest}
        />
        <PartnershipsSection onSelectPartnership={handleSelectPartnership} />
        <RegistrationSection
          selectedType={registrationType}
          selectedProject={selectedProject}
          selectedParticipationStyle={participationStyle}
          onChangeType={setRegistrationType}
          onClearSelectedProject={() => setSelectedProject(null)}
        />
      </main>
      <Footer />
    </div>
  );
}
