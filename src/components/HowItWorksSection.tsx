import React from 'react';
import { Upload, Shield, Search, ArrowRight } from 'lucide-react';

export function HowItWorksSection() {
  const steps = [
    {
      icon: Upload,
      title: "Students Share Experiences",
      description: "Upload your interview experiences, internship stories, and career insights to help fellow students.",
      color: "from-brand-x to-accent-coral"
    },
    {
      icon: Shield,
      title: "Academic Team Verifies",
      description: "Our expert academic team reviews and curates all submissions to ensure quality and authenticity.",
      color: "from-primary to-brand-share"
    },
    {
      icon: Search,
      title: "Search & Learn Smarter",
      description: "Use advanced filters to find relevant experiences and learn from peers who've succeeded in your field.",
      color: "from-accent-coral to-brand-x"
    }
  ];

  return (
    <section className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-text-primary mb-6">
            How It Works
          </h2>
          <p className="text-xl text-text-muted max-w-2xl mx-auto">
            Simple steps to transform your career journey through peer learning
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              {/* Step Card */}
              <div className="xshare-card text-center relative overflow-hidden">
                {/* Background Pattern */}
                <div className="absolute top-0 right-0 w-32 h-32 opacity-10">
                  <div className={`w-full h-full bg-gradient-to-br ${step.color} rounded-full transform translate-x-16 -translate-y-16`}></div>
                </div>
                
                {/* Step Number */}
                <div className="relative z-10 mb-6">
                  <div className="flex justify-center mb-4">
                    <div className={`w-16 h-16 bg-gradient-to-br ${step.color} rounded-2xl flex items-center justify-center`}>
                      <step.icon className="h-8 w-8 text-white" />
                    </div>
                  </div>
                  
                  <div className="absolute -top-2 -left-2 w-8 h-8 bg-text-primary text-white rounded-full flex items-center justify-center text-sm font-bold">
                    {index + 1}
                  </div>
                </div>
                
                <h3 className="text-xl font-bold text-text-primary mb-4 relative z-10">
                  {step.title}
                </h3>
                
                <p className="text-text-muted leading-relaxed relative z-10">
                  {step.description}
                </p>
                
                {/* Accent Bar */}
                <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${step.color}`}></div>
              </div>

              {/* Arrow Between Steps (Desktop) */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
                  <div className="w-8 h-8 bg-surface rounded-full flex items-center justify-center shadow-soft border border-border">
                    <ArrowRight className="h-4 w-4 text-primary" />
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="inline-flex items-center space-x-2 text-text-muted mb-4">
            <div className="w-2 h-2 bg-primary rounded-full"></div>
            <span>Ready to start your journey?</span>
            <div className="w-2 h-2 bg-brand-x rounded-full"></div>
          </div>
          <p className="text-lg text-text-primary font-semibold">
            Join thousands of students already benefiting from peer experiences
          </p>
        </div>
      </div>
    </section>
  );
}