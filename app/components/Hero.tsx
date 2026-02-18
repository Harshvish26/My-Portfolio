
'use client';

import { useEffect, useState } from 'react';

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false);
  const [currentText, setCurrentText] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  const texts = [
    "Building reliable, scalable, and smart web solutions",
    "Crafting modern full-stack applications",
    "Turning ideas into digital reality"
  ];

  useEffect(() => {
    setIsVisible(true);
  }, []);

  useEffect(() => {
    const timeout = setTimeout(() => {
      const current = texts[currentText];
      
      if (isDeleting) {
        setDisplayText(current.substring(0, displayText.length - 1));
        if (displayText === '') {
          setIsDeleting(false);
          setCurrentText((prev) => (prev + 1) % texts.length);
        }
      } else {
        setDisplayText(current.substring(0, displayText.length + 1));
        if (displayText === current) {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      }
    }, isDeleting ? 50 : 100);

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, currentText, texts]);

  return (
    <section id="hero" className="min-h-screen flex items-center relative overflow-hidden" 
      style={{
        backgroundImage: 'url(https://readdy.ai/api/search-image?query=Modern%20professional%20workspace%20with%20clean%20desk%20setup%2C%20laptop%2C%20coding%20environment%2C%20soft%20lighting%2C%20minimalist%20design%2C%20tech%20atmosphere%2C%20clean%20background%20perfect%20for%20text%20overlay%20on%20left%20side%2C%20premium%20quality%2C%20contemporary%20office%20space&width=1920&height=1080&seq=hero-bg&orientation=landscape)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}>
      <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/85 to-white/60"></div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className={`transform transition-all duration-1000 ${
            isVisible ? 'translate-x-0 opacity-100' : '-translate-x-10 opacity-0'
          }`}>
            <div className="mb-8">
              <h1 className="text-5xl lg:text-6xl font-bold text-gray-800 mb-4 leading-tight">
                <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Harsh
                </span>
                <span className="text-gray-800 block">Vishwakarma</span>
              </h1>
              <p className="text-xl lg:text-2xl text-gray-600 font-medium mb-4">
                Full-Stack Developer | MERN Stack | Java + DSA
              </p>
              <div className="h-8 flex items-center">
                <p className="text-lg text-blue-600 font-medium">
                  {displayText}
                  <span className="animate-pulse">|</span>
                </p>
              </div>
            </div>
            
            <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 shadow-lg border border-gray-200">
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600 mb-1">5+</div>
                  <div className="text-sm text-gray-600">Projects Built</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-600 mb-1">3+</div>
                  <div className="text-sm text-gray-600">Internships</div>
                </div>
              </div>
              
              <p className="text-gray-700 leading-relaxed">
                Passionate about creating efficient, user-friendly applications with clean code 
                and modern technologies. Experienced in both frontend and backend development.
              </p>
            </div>
          </div>
          
          <div className={`transform transition-all duration-1000 delay-300 ${
            isVisible ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-0'
          }`}>
            <div className="relative">
              <div className="w-80 h-80 lg:w-96 lg:h-96 mx-auto relative">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-400 via-purple-500 to-pink-500 rounded-full animate-spin-slow"></div>
                <div className="absolute inset-2 bg-white rounded-full"></div>
                <img 
                  src="https://static.readdy.ai/image/94ab2c84415fa65719ff3c223bc30b34/fba8792ea62cbc4401afeec7e8d34891.jfif"
                  alt="Harsh Vishwakarma"
                  className="absolute inset-4 w-auto h-auto object-cover rounded-full shadow-2xl object-top"
                />
              </div>
              
              <div className="absolute -top-4 -right-4 w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center animate-bounce">
                <i className="ri-code-s-slash-line text-white text-2xl"></i>
              </div>
              
              <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-gradient-to-r from-green-500 to-blue-500 rounded-full flex items-center justify-center animate-pulse">
                <i className="ri-reactjs-line text-white text-xl"></i>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
