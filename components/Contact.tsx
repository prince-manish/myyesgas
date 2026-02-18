import { Phone, Mail, MapPin, MessageCircle } from 'lucide-react';

interface ContactProps {
  onBookClick: () => void;
}

export default function Contact({ onBookClick }: ContactProps) {
  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-blue-900 mb-4">
            Get In Touch
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Contact us for any inquiries or to book your connection
          </p>
        </div>

        {/* Contact Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {/* Phone */}
          <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition text-center border-t-4 border-orange-600">
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center">
                <Phone className="text-orange-600" size={32} />
              </div>
            </div>
            <h3 className="text-xl font-bold text-blue-900 mb-2">Call Us</h3>
            <p className="text-gray-600 mb-2">
              <a href="tel:1800-419-8757" className="font-semibold text-blue-900 hover:text-orange-600">
                1800-419-8757
              </a>
            </p>
            <p className="text-sm text-gray-500">Available 24/7</p>
          </div>

          {/* Email */}
          <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition text-center border-t-4 border-blue-600">
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                <Mail className="text-blue-600" size={32} />
              </div>
            </div>
            <h3 className="text-xl font-bold text-blue-900 mb-2">Email</h3>
            <p className="text-gray-600 mb-2">
              <a href="mailto:support@yesgas.com" className="font-semibold text-blue-900 hover:text-orange-600">
                support@yesgas.com
              </a>
            </p>
            <p className="text-sm text-gray-500">Response within 2 hours</p>
          </div>

          {/* WhatsApp */}
          <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition text-center border-t-4 border-green-600">
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                <MessageCircle className="text-green-600" size={32} />
              </div>
            </div>
            <h3 className="text-xl font-bold text-blue-900 mb-2">WhatsApp</h3>
            <p className="text-gray-600 mb-2">
              <a href="https://wa.me/919354012163" target="_blank" rel="noopener noreferrer" className="font-semibold text-blue-900 hover:text-green-600">
                +91 93540 12163
              </a>
            </p>
            <p className="text-sm text-gray-500">Chat instantly</p>
          </div>

          {/* Address */}
          <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition text-center border-t-4 border-purple-600">
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center">
                <MapPin className="text-purple-600" size={32} />
              </div>
            </div>
            <h3 className="text-xl font-bold text-blue-900 mb-2">Visit Us</h3>
            <p className="text-sm text-gray-600 mb-1">
              <strong>Office:</strong> 2/639, Viram Khand-2, Gomti nagar, Lucknow, 226010
            </p>
            <p className="text-xs text-gray-500 mt-3">
              <strong>Plant:</strong> Khasra no- 1497, Tricochan Kerakat, Rehati Trilochan, Badagaon, Jaunpur UP- 222102
            </p>
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-blue-900 to-blue-800 rounded-lg p-12 text-center">
          <h3 className="text-3xl font-bold text-white mb-4">
            Ready to get started?
          </h3>
          <p className="text-xl text-blue-100 mb-8">
            Book your gas connection today and enjoy uninterrupted service
          </p>
          <button
            onClick={onBookClick}
            className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-3 rounded-lg font-semibold transition transform hover:scale-105"
          >
            Book Now
          </button>
        </div>
      </div>
    </section>
  );
}
