'use client';

import { useState, useEffect } from 'react';

export default function Quotes() {
  const [currentQuote, setCurrentQuote] = useState(0);
  
  const quotes = [
    {
      text: "Code is poetry written for machines but read by humans.",
      author: "Anonymous"
    },
    {
      text: "Stay curious, keep building, and never stop learning.",
      author: "Tech Wisdom"
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentQuote((prev) => (prev + 1) % quotes.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [quotes.length]);

  return (
    <section className="py-20 bg-gradient-to-br from-blue-600 to-purple-700 text-white">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <div className="w-16 h-16 flex items-center justify-center bg-white/20 rounded-full mx-auto mb-8">
          <i className="ri-double-quotes-l text-2xl"></i>
        </div>
        
        <div className="relative h-32 flex items-center justify-center">
          {quotes.map((quote, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-all duration-500 ${
                index === currentQuote ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-4'
              }`}
            >
              <blockquote className="text-2xl lg:text-3xl font-light italic mb-6 leading-relaxed">
                "{quote.text}"
              </blockquote>
              <cite className="text-lg font-medium not-italic">
                — {quote.author}
              </cite>
            </div>
          ))}
        </div>
        
        <div className="flex justify-center space-x-3 mt-8">
          {quotes.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentQuote(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 cursor-pointer ${
                index === currentQuote ? 'bg-white' : 'bg-white/50'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}