import React from 'react';
import { AlertCircle, Check } from 'lucide-react';

export function ProblemsSection() {
  const problems = [
    {
      title: "Lack of Reliable Career Insights",
      problem: "Students struggle to find authentic, first-hand information about career paths, interview processes, and industry expectations.",
      solution: "XShare provides verified experiences from peers who've successfully navigated similar career journeys."
    },
    {
      title: "Information Gap Between Campuses", 
      problem: "Each college operates in isolation, missing opportunities to learn from successful strategies at other institutions.",
      solution: "XShare connects students across universities, creating a nationwide knowledge sharing network."
    },
    {
      title: "No Safe Space for Open Sharing",
      problem: "Students hesitate to share failures, rejections, or challenges due to fear of judgment or lack of appropriate platforms.",
      solution: "XShare offers a supportive community where honest experiences help others learn and grow confidently."
    }
  ];

  return (
    <section className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-text-primary mb-4">
            Problems We Solve
          </h2>
          <p className="text-xl text-text-muted max-w-2xl mx-auto">
            Understanding the real challenges students face in their career journey
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {problems.map((item, index) => (
            <div key={index} className="xshare-card group">
              <div className="flex items-start space-x-4 mb-6">
                <div className="flex-shrink-0 w-12 h-12 bg-destructive/10 rounded-full flex items-center justify-center">
                  <AlertCircle className="h-6 w-6 text-destructive" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-text-primary mb-2">{item.title}</h3>
                </div>
              </div>
              
              <p className="text-text-muted mb-6 leading-relaxed">{item.problem}</p>
              
              <div className="border-t border-border/50 pt-6">
                <div className="flex items-start space-x-3">
                  <div className="flex-shrink-0 w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                    <Check className="h-4 w-4 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-primary mb-2">XShare fixes this by:</h4>
                    <p className="text-sm text-text-muted">{item.solution}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}