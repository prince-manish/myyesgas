import { Flame } from 'lucide-react';

interface HeroProps {
  onBookClick: () => void;
}

export default function Hero({ onBookClick }: HeroProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-blue-900 via-blue-800 to-blue-700 min-h-[600px] flex items-center py-20">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-orange-400 rounded-full blur-3xl"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 w-full">
        <div className="max-w-2xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white bg-opacity-95 text-orange-600 px-4 py-2 rounded-full mb-6 font-semibold text-sm">
            <Flame size={18} />
            <span>Reliable Energy Solutions</span>
          </div>

          {/* Headline */}
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Reliable. Efficient.{' '}
            <span className="text-orange-400">Safe.</span>
          </h1>

          {/* Description */}
          <p className="text-xl text-gray-100 mb-8 leading-relaxed">
            Your trusted gas service experts. We deliver clean, affordable, and uninterrupted gas supply to homes and businesses across India.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={onBookClick}
              className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-3 rounded-lg font-semibold transition transform hover:scale-105"
            >
              Book Connection
            </button>
            <a
              href="#services"
              className="border-2 border-white text-white hover:bg-white hover:text-blue-900 px-8 py-3 rounded-lg font-semibold transition text-center"
            >
              Learn More
            </a>
          </div>
        </div>
      </div>

      {/* Wave Divider */}
      <svg
        className="absolute bottom-0 left-0 w-full"
        viewBox="0 0 1200 120"
        preserveAspectRatio="none"
      >
        <path
          d="M0,50 Q300,0 600,50 T1200,50 L1200,120 L0,120 Z"
          fill="white"
        ></path>
      </svg>
    </section>
  );
}
