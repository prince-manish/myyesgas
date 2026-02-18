import { Flame, Zap, Building2, Phone } from 'lucide-react';

const services = [
  {
    id: 1,
    title: 'Domestic LPG',
    description: 'Safe and reliable LPG supply for your home cooking needs.',
    icon: Flame,
    image: 'https://hamsaai.fun/image/4.png',
  },
  {
    id: 2,
    title: 'Auto LPG',
    description: 'Affordable fuel solution for your vehicles.',
    icon: Zap,
    image: 'https://hamsaai.fun/image/2.png',
  },
  {
    id: 3,
    title: 'Commercial Supply',
    description: 'Bulk gas supply for commercial and industrial use.',
    icon: Building2,
    image: 'https://hamsaai.fun/image/1.png',
  },
  {
    id: 4,
    title: '24/7 Support',
    description: 'Round-the-clock customer support and emergency service.',
    icon: Phone,
    image: 'https://hamsaai.fun/image/3.webp',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-blue-900 mb-4">
            Our Services
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Comprehensive gas solutions tailored to meet your needs
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.id}
                className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition transform hover:-translate-y-2"
              >
                {/* Service Image */}
                <div className="h-48 bg-gray-200 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Service Content */}
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                      <Icon className="text-orange-600" size={24} />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-blue-900 mb-2">
                    {service.title}
                  </h3>
                  <p className="text-gray-600">
                    {service.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
