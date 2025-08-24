import React from 'react';
import { Shield, Search, Globe, Users, BookOpen, Target } from 'lucide-react';

export function BenefitsSection() {
  const benefits = [
    {
      icon: Shield,
      title: "Authentic & Verified",
      description: "All experiences are curated by our academic team to ensure reliability and accuracy."
    },
    {
      icon: Search,
      title: "Smart Discovery",
      description: "Advanced search and filtering helps you find exactly the insights you need for your career path."
    },
    {
      icon: Globe,
      title: "Nationwide Network",
      description: "Connect with students and alumni from universities across the country."
    },
    {
      icon: Users,
      title: "Peer Learning",
      description: "Learn from those who've walked the same path and achieved success in their careers."
    },
    {
      icon: BookOpen,
      title: "Comprehensive Resources",
      description: "Access interview experiences, internship reviews, company insights, and career guidance."
    },
    {
      icon: Target,
      title: "Personalized Experience",
      description: "Get recommendations based on your interests, skills, and career aspirations."
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-surface via-primary/5 to-brand-x/5">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-text-primary mb-6">
            Focus on <span className="text-transparent bg-gradient-to-r from-primary to-brand-x bg-clip-text">Benefits</span>
          </h2>
          <p className="text-xl text-text-muted max-w-3xl mx-auto leading-relaxed">
            A dedicated platform where students share authentic career experiences, ask questions, 
            and learn from peers—organized, searchable, and accessible to everyone.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <div key={index} className="xshare-card group text-center">
              <div className="flex justify-center mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-brand-share rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <benefit.icon className="h-8 w-8 text-white" />
                </div>
              </div>
              
              <h3 className="text-xl font-bold text-text-primary mb-4">
                {benefit.title}
              </h3>
              
              <p className="text-text-muted leading-relaxed">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>

        {/* Success Stories */}
        <div className="mt-16 text-center">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex flex-col items-center">
              <div className="w-20 h-20 bg-gradient-to-r from-brand-x to-accent-coral rounded-full flex items-center justify-center mb-4">
                <span className="text-2xl font-bold text-white">94%</span>
              </div>
              <h3 className="font-bold text-text-primary mb-2">Success Rate</h3>
              <p className="text-text-muted text-sm">Students find their career path faster</p>
            </div>
            
            <div className="flex flex-col items-center">
              <div className="w-20 h-20 bg-gradient-to-r from-primary to-brand-share rounded-full flex items-center justify-center mb-4">
                <span className="text-2xl font-bold text-white">2x</span>
              </div>
              <h3 className="font-bold text-text-primary mb-2">Faster Placement</h3>
              <p className="text-text-muted text-sm">Compared to traditional methods</p>
            </div>
            
            <div className="flex flex-col items-center">
              <div className="w-20 h-20 bg-gradient-to-r from-accent-coral to-brand-x rounded-full flex items-center justify-center mb-4">
                <span className="text-2xl font-bold text-white">10K+</span>
              </div>
              <h3 className="font-bold text-text-primary mb-2">Happy Students</h3>
              <p className="text-text-muted text-sm">Across 500+ universities</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}