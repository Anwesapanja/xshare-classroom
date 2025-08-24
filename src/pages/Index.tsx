import React, { useState } from 'react';
import { Navigation } from '@/components/Navigation';
import { HeroSection } from '@/components/HeroSection';
import { AboutSection } from '@/components/AboutSection';
import { ProblemsSection } from '@/components/ProblemsSection';
import { BenefitsSection } from '@/components/BenefitsSection';
import { HowItWorksSection } from '@/components/HowItWorksSection';
import { TargetAudienceSection } from '@/components/TargetAudienceSection';
import { Footer } from '@/components/Footer';
import { OnboardingModal } from '@/components/OnboardingModal';
import Sidebar from '@/components/Sidebar';

const Index = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSideBarOpen, setSideBarOpen] = useState(window.innerWidth >= 1024);

  const handleOpenModal = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const toggleSideBar = () => {
    setSideBarOpen(!isSideBarOpen);
  }

  React.useEffect(() => {
    const handleResize = () => {
      setSideBarOpen(window.innerWidth >= 1024);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [window.innerWidth]);

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <Navigation onLoginClick={handleOpenModal} onSideBarButtonClick={toggleSideBar} />
      
      {/* Main Layout with Sidebar */}
      <div className="flex flex-col lg:flex-row">
        {/* Sidebar - Hidden on mobile, shows on desktop */}
        <div style={{display: isSideBarOpen ? "block" : "none"}}>
          <Sidebar />
        </div>
        
        {/* Main Content */}
        <div className="flex-1 w-full">
          {/* Hero Section */}
          <HeroSection onJoinClick={handleOpenModal} />
          
          {/* About Section */}
          <AboutSection />
          
          {/* Problems We Solve */}
          <ProblemsSection />
          
          {/* Benefits Section */}
          <BenefitsSection />
          
          {/* How It Works */}
          <HowItWorksSection />
          
          {/* Target Audience */}
          <TargetAudienceSection />
          
          {/* FAQ Section */}
          <div className="py-16 px-4 sm:px-6 lg:px-8 bg-muted/30">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold text-center mb-12 text-foreground">
                Frequently Asked Questions
              </h2>
              <div className="grid gap-6 md:grid-cols-2">
                <div className="space-y-4">
                  <div className="bg-surface p-6 rounded-lg border border-border">
                    <h3 className="font-semibold mb-2 text-foreground">How do I join the platform?</h3>
                    <p className="text-text-muted">Click on "Join With Us" and complete the registration process with your academic details.</p>
                  </div>
                  <div className="bg-surface p-6 rounded-lg border border-border">
                    <h3 className="font-semibold mb-2 text-foreground">Are the courses free?</h3>
                    <p className="text-text-muted">We offer both free and premium courses. Check the course details for pricing information.</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="bg-surface p-6 rounded-lg border border-border">
                    <h3 className="font-semibold mb-2 text-foreground">How can organizations partner with us?</h3>
                    <p className="text-text-muted">Organizations can contact us through the contact details section to discuss partnership opportunities.</p>
                  </div>
                  <div className="bg-surface p-6 rounded-lg border border-border">
                    <h3 className="font-semibold mb-2 text-foreground">Do you provide placement assistance?</h3>
                    <p className="text-text-muted">Yes, we provide resume preparation, interview guidance, and connect students with opportunities.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Reviews Section */}
          <div className="py-16 px-4 sm:px-6 lg:px-8 bg-background">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold text-center mb-12 text-foreground">
                Review as Comments
              </h2>
              <div className="bg-surface p-8 rounded-lg border border-border shadow-sm">
                <p className="text-center text-text-muted mb-6">
                  Share your experience with our courses and services. Your feedback helps us improve!
                </p>
                <div className="max-w-md mx-auto">
                  <div className="p-4 bg-muted/50 rounded-lg border-2 border-dashed border-border text-center">
                    <p className="text-sm text-text-muted">
                      To enable reviews and comments, connect your project to Supabase to store user feedback securely.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Footer */}
          <Footer />
        </div>
      </div>
      
      {/* Onboarding Modal */}
      <OnboardingModal 
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </div>
  );
};

export default Index;
