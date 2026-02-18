
'use client';

import { useEffect, useState } from 'react';

export default function Footer() {
  const socialLinks = [
    { icon: 'ri-github-fill', href: 'https://github.com/harsh-vishwakarma', label: 'GitHub' },
    { icon: 'ri-linkedin-fill', href: 'https://linkedin.com/in/harsh-vishwakarma', label: 'LinkedIn' },
    { icon: 'ri-twitter-fill', href: '#', label: 'Twitter' },
    { icon: 'ri-mail-line', href: 'mailto:vishwakarmaharah@gmail.com', label: 'Email' }
  ];

  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="bg-gradient-to-r from-gray-900 via-blue-900 to-purple-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-2xl font-bold mb-4" style={{ fontFamily: 'var(--font-pacifico)' }}>
              Harsh Vishwakarma
            </h3>
            <p className="text-gray-300 mb-4">
              Full-Stack Developer passionate about creating innovative solutions and beautiful user experiences.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 flex items-center justify-center bg-white/10 backdrop-blur-sm rounded-full hover:bg-gradient-to-r hover:from-blue-500 hover:to-purple-500 transition-all duration-200 cursor-pointer transform hover:-translate-y-1"
                  aria-label={link.label}
                >
                  <i className={`${link.icon} text-lg`}></i>
                </a>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {[
                { name: 'Home', id: 'hero' },
                { name: 'About', id: 'about' },
                { name: 'Skills', id: 'skills' },
                { name: 'Projects', id: 'projects' }
              ].map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth' })}
                    className="text-gray-300 hover:text-white transition-colors duration-200 cursor-pointer hover:underline"
                  >
                    {item.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Get In Touch</h4>
            <div className="space-y-2">
              <p className="text-gray-300">
                <i className="ri-mail-line mr-2"></i>
                vishwakarmaharah@gmail.com
              </p>
              <p className="text-gray-300">
                <i className="ri-phone-line mr-2"></i>
                +91 7354135230
              </p>
              <p className="text-gray-300">
                <i className="ri-map-pin-line mr-2"></i>
                Bhopal, India
              </p>
            </div>
          </div>
        </div>
        
        <div className="border-t border-white/20 pt-8 text-center">
          <p className="text-gray-300">
            © {year ?? ''} Harsh Vishwakarma. All rights reserved. Built with passion and React.
          </p>
        </div>
      </div>
    </footer>
  );
}
