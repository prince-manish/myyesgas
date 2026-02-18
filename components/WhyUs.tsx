import { CheckCircle, Zap, Users, Shield } from 'lucide-react';

const reasons = [
  {
    id: 1,
    title: 'Trusted',
    description: 'Serving customers with reliability and integrity for years.',
    icon: CheckCircle,
  },
  {
    id: 2,
    title: 'Efficient',
    description: 'Fast delivery and responsive customer service.',
    icon: Zap,
  },
  {
    id: 3,
    title: 'Customer First',
    description: 'Your satisfaction is our top priority.',
    icon: Users,
  },
  {
    id: 4,
    title: 'Quality Assured',
    description: 'Premium quality products and services guaranteed.',
    icon: Shield,
  },
];

export default function WhyUs() {
  return (
    <section id="why-us" className="py-20 bg-gradient-to-br from-blue-50 to-orange-50">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-blue-900 mb-4">
            Why Choose Yes GAS?
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            We are committed to providing the best gas services with excellence
          </p>
        </div>

        {/* Reasons Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {reasons.map((reason) => {
            const Icon = reason.icon;
            return (
              <div
                key={reason.id}
                className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition text-center"
              >
                <div className="flex justify-center mb-4">
                  <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center">
                    <Icon className="text-orange-600" size={32} />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-blue-900 mb-2">
                  {reason.title}
                </h3>
                <p className="text-gray-600">
                  {reason.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
