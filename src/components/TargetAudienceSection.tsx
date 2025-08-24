import React from 'react';
import { GraduationCap, Briefcase, Users, Building } from 'lucide-react';

export function TargetAudienceSection() {
  const audiences = [
    {
      icon: GraduationCap,
      title: "Students",
      subtitle: "Primary Audience",
      description: "Students preparing for placements, internships, and career transitions seeking authentic peer insights.",
      features: ["Interview experiences", "Placement preparation", "Career guidance", "Peer networking"],
      gradient: "from-brand-x to-accent-coral"
    },
    {
      icon: Users,
      title: "Career Cells", 
      subtitle: "Secondary Audience",
      description: "Academic institutions and career development teams looking to enhance student success rates.",
      features: ["Student tracking", "Success analytics", "Resource sharing", "Alumni connection"],
      gradient: "from-primary to-brand-share"
    },
    {
      icon: Briefcase,
      title: "Alumni Network",
      subtitle: "Secondary Audience", 
      description: "Graduates who want to give back by sharing experiences and mentoring current students.",
      features: ["Experience sharing", "Mentorship programs", "Industry insights", "Network building"],
      gradient: "from-accent-coral to-brand-x"
    },
    {
      icon: Building,
      title: "Recruiters",
      subtitle: "Secondary Audience",
      description: "HR professionals and recruiters seeking talented, well-prepared candidates from universities.",
      features: ["Talent discovery", "University partnerships", "Hiring insights", "Campus connections"],
      gradient: "from-brand-share to-primary"
    }
  ];

  return (
    <section className="py-20 bg-surface/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-text-primary mb-6">
            Who We Serve
          </h2>
          <p className="text-xl text-text-muted max-w-2xl mx-auto">
            Connecting different stakeholders in the education and career ecosystem
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {audiences.map((audience, index) => (
            <div key={index} className="xshare-card group">
              <div className="flex items-start space-x-4">
                <div className={`flex-shrink-0 w-16 h-16 bg-gradient-to-br ${audience.gradient} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                  <audience.icon className="h-8 w-8 text-white" />
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h3 className="text-2xl font-bold text-text-primary">{audience.title}</h3>
                    <span className="text-sm px-3 py-1 bg-primary/10 text-primary rounded-full font-medium">
                      {audience.subtitle}
                    </span>
                  </div>
                  
                  <p className="text-text-muted mb-4 leading-relaxed">
                    {audience.description}
                  </p>
                  
                  <div className="grid grid-cols-2 gap-2">
                    {audience.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-primary rounded-full"></div>
                        <span className="text-sm text-text-muted">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="inline-flex items-center space-x-4 bg-gradient-to-r from-primary/10 to-brand-x/10 rounded-2xl p-8 border border-primary/20">
            <div className="flex -space-x-2">
              <div className="w-10 h-10 bg-gradient-to-r from-brand-x to-accent-coral rounded-full border-2 border-white"></div>
              <div className="w-10 h-10 bg-gradient-to-r from-primary to-brand-share rounded-full border-2 border-white"></div>
              <div className="w-10 h-10 bg-gradient-to-r from-accent-coral to-brand-x rounded-full border-2 border-white"></div>
            </div>
            <div className="text-left">
              <h3 className="font-bold text-text-primary mb-1">Join Our Growing Community</h3>
              <p className="text-sm text-text-muted">Whether you're a student, educator, alumni, or recruiter - there's a place for you in XShare</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}