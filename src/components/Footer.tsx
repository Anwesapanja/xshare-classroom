import React from 'react';
import { Mail, Phone, MapPin, Linkedin, Instagram, Youtube } from 'lucide-react';
export function Footer() {
  return <footer className="bg-text-primary text-white py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <div className="xshare-logo text-3xl font-bold mb-4">
              <span className="text-brand-x">X</span>
              <span className="text-brand-share">Share</span>
            </div>
            <p className="text-xl text-gray-300 mb-4">From Campus to Career</p>
            <p className="text-gray-400 max-w-md leading-relaxed">
              Empowering students with authentic peer experiences, verified insights, 
              and a supportive community to accelerate their career journey.
            </p>
            
            <div className="flex space-x-4 mt-6">
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-brand-share transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-brand-x transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-accent-coral transition-colors">
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {[{
              label: 'About',
              href: '#'
            }, {
              label: 'How It Works',
              href: '#'
            }, {
              label: 'Success Stories',
              href: '#'
            }, {
              label: 'FAQ',
              href: '#'
            }, {
              label: 'Contact',
              href: '#'
            }, {
              label: 'Privacy Policy',
              href: '#'
            }].map(link => <li key={link.label}>
                  <a href={link.href} className="text-gray-400 hover:text-white transition-colors">
                    {link.label}
                  </a>
                </li>)}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Get in Touch</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Mail className="h-4 w-4 text-brand-x" />
                <span className="text-gray-400">xs@xshare.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-4 w-4 text-brand-share" />
                <span className="text-gray-400">+91 98765 4321</span>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="h-4 w-4 text-accent-coral mt-1" />
                <span className="text-gray-400">
                  Innovation Hub, Tech City<br />
                  Bangalore, Karnataka 560001
                </span>
              </div>
            </div>

            {/* Target Audience */}
            <div className="mt-6">
              <h4 className="font-semibold text-sm uppercase tracking-wide text-gray-300 mb-2">For</h4>
              <div className="space-y-1 text-sm text-gray-400">
                <p>• Students preparing for placements</p>
                <p>• Career guidance counselors</p>
                <p>• Alumni networks</p>
                <p>• Recruitment teams</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">© 2025 XShare. All rights reserved.</p>
            
          </div>
        </div>
      </div>
    </footer>;
}