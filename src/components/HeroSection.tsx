import React from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, Users, BookOpen, TrendingUp } from 'lucide-react';
import heroImage from '@/assets/hero-students.jpg';

interface HeroSectionProps {
  onJoinClick: () => void;
}

export function HeroSection({ onJoinClick }: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden py-20 lg:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="order-2 lg:order-1">
            <div className="xshare-logo text-4xl md:text-5xl font-bold mb-4">
              <span className="logo-x">X</span>
              <span className="logo-share">Share</span>
            </div>
            <h2 className="text-xl md:text-2xl text-text-muted mb-6 font-medium">
              From Campus to Career
            </h2>
            
            <h1 className="text-4xl md:text-6xl font-bold text-text-primary mb-6 leading-tight">
              Connect, Learn, 
              <span className="text-transparent bg-gradient-to-r from-brand-x to-accent-coral bg-clip-text">
                {" "}Grow
              </span>
            </h1>
            
            <p className="text-lg md:text-xl text-text-muted mb-8 max-w-lg">
              Join the ultimate platform where students share authentic career experiences, 
              internship insights, and academic wisdom. Your peer-to-peer journey starts here.
            </p>

            {/* Stats */}
            <div className="flex flex-wrap gap-6 mb-8">
              <div className="flex items-center space-x-2">
                <Users className="h-5 w-5 text-primary" />
                <span className="text-sm font-medium">10,000+ Students</span>
              </div>
              <div className="flex items-center space-x-2">
                <BookOpen className="h-5 w-5 text-primary" />
                <span className="text-sm font-medium">500+ Universities</span>
              </div>
              <div className="flex items-center space-x-2">
                <TrendingUp className="h-5 w-5 text-primary" />
                <span className="text-sm font-medium">95% Success Rate</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                onClick={onJoinClick}
                className="btn-hero text-lg px-8 py-4 group"
              >
                Join Now
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button 
                variant="outline" 
                className="btn-outline-teal text-lg px-8 py-4"
              >
                Learn More
              </Button>
            </div>
          </div>

          {/* Hero Image */}
          <div className="order-1 lg:order-2">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-brand-x/20 to-accent-coral/20 rounded-3xl transform rotate-3"></div>
              <img
                src={heroImage}
                alt="Students collaborating and sharing career experiences on XShare platform"
                className="relative z-10 w-full h-auto rounded-3xl shadow-soft hobar"
              />
              
              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 bg-surface rounded-2xl p-4 shadow-soft">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-brand-x rounded-full animate-pulse"></div>
                  <span className="text-sm font-medium">Live Sharing</span>
                </div>
              </div>
              
              <div className="absolute -bottom-4 -left-4 bg-surface rounded-2xl p-4 shadow-soft">
                <div className="flex items-center space-x-2">
                  <TrendingUp className="h-4 w-4 text-primary" />
                  <span className="text-sm font-medium">Career Growth</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Background Decoration */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-gradient-to-bl from-brand-x/10 to-transparent rounded-full -translate-y-36 translate-x-36"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-primary/10 to-transparent rounded-full translate-y-48 -translate-x-48"></div>
    </section>
  );
}