import { Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-blue-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4">
        {/* Footer Content */}
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <h4 className="text-xl font-bold mb-4">YES GAS</h4>
            <p className="text-blue-100 text-sm">
              Providing reliable gas solutions to homes and businesses across India.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-blue-100 text-sm">
              <li>
                <a href="#services" className="hover:text-white transition">
                  Services
                </a>
              </li>
              <li>
                <a href="#why-us" className="hover:text-white transition">
                  Why Us
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-bold mb-4">Services</h4>
            <ul className="space-y-2 text-blue-100 text-sm">
              <li>Domestic LPG</li>
              <li>Auto LPG</li>
              <li>Commercial Supply</li>
              <li>24/7 Support</li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h4 className="text-lg font-bold mb-4">Follow Us</h4>
            <div className="flex gap-4">
              <a href="#" className="hover:text-orange-400 transition">
                <Facebook size={24} />
              </a>
              <a href="#" className="hover:text-orange-400 transition">
                <Twitter size={24} />
              </a>
              <a href="#" className="hover:text-orange-400 transition">
                <Linkedin size={24} />
              </a>
              <a href="#" className="hover:text-orange-400 transition">
                <Instagram size={24} />
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-blue-800 pt-8">
          {/* Footer Bottom */}
          <div className="flex flex-col md:flex-row justify-between items-center text-blue-100 text-sm">
            <p>
              &copy; {currentYear} Yes GAS. All rights reserved. | UBS Industries Chemicals Private Limited
            </p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-white transition">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-white transition">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
