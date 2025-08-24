import React from 'react';
import { ArrowLeftRight, Share, Users, TrendingUp } from 'lucide-react';

export function AboutSection() {
  return (
    <section className="py-20 bg-surface/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Visual Side */}
          <div className="order-2 lg:order-1">
            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <div className="xshare-card">
                  <ArrowLeftRight className="h-12 w-12 text-brand-x mb-4" />
                  <h3 className="text-xl font-semibold mb-2">Experience</h3>
                  <p className="text-text-muted">Real stories from students who've been there</p>
                </div>
                <div className="xshare-card mt-8">
                  <Share className="h-12 w-12 text-brand-share mb-4" />
                  <h3 className="text-xl font-semibold mb-2">Exchange</h3>
                  <p className="text-text-muted">Knowledge sharing that makes a difference</p>
                </div>
                <div className="xshare-card -mt-4">
                  <Users className="h-12 w-12 text-accent-coral mb-4" />
                  <h3 className="text-xl font-semibold mb-2">Community</h3>
                  <p className="text-text-muted">Connect with peers nationwide</p>
                </div>
                <div className="xshare-card mt-4">
                  <TrendingUp className="h-12 w-12 text-primary mb-4" />
                  <h3 className="text-xl font-semibold mb-2">Growth</h3>
                  <p className="text-text-muted">Accelerate your career journey</p>
                </div>
              </div>
            </div>
          </div>

          {/* Content Side */}
          <div className="order-1 lg:order-2">
            <div className="max-w-lg">
              <h2 className="text-4xl md:text-5xl font-bold text-text-primary mb-6">
                How <span className="xshare-logo">
                  <span className="logo-x">X</span>
                  <span className="logo-share">Share</span>
                </span> Works?
              </h2>
              
              <div className="space-y-6 text-lg text-text-muted">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-brand-x rounded-full flex items-center justify-center text-white font-bold text-sm mt-1">
                    X
                  </div>
                  <div>
                    <h3 className="font-semibold text-text-primary mb-2">Experience</h3>
                    <p>Students share authentic experiences from internships, placements, and career journeys. Every story is verified and curated for maximum value.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-brand-share rounded-full flex items-center justify-center text-white font-bold text-sm mt-1">
                    S
                  </div>
                  <div>
                    <h3 className="font-semibold text-text-primary mb-2">Share</h3>
                    <p>Our platform creates a safe space for open sharing of challenges, successes, tips, and lessons learned from real campus-to-career transitions.</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 p-6 bg-gradient-to-r from-primary/10 to-brand-x/10 rounded-2xl border border-primary/20">
                <p className="text-primary font-semibold">
                  "The bridge between academic knowledge and real-world success"
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}