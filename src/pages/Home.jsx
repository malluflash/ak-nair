import React from 'react';
import { Link } from 'react-router-dom';
import Hero from '../components/ui/Hero';
import Button from '../components/ui/Button';
import Card, { CardHeader, CardBody } from '../components/ui/Card';
import SectionHeader from '../components/ui/SectionHeader';
import { servicesData } from '../data/services';

const Home = () => {
  const stats = [
    { number: '13+', label: 'Years Experience' },
    { number: '100+', label: 'Clients Served' },
    { number: '10+', label: 'Industries' },
    { number: '4', label: 'Countries' },
  ];

  return (
    <div>
      {/* Hero Section */}
      <Hero
        subtitle="Professional Services Excellence"
        title="Advising Boards, Advancing Businesses"
        description="Partner-led, technology-driven accounting and advisory services for businesses across the Middle East and beyond."
        primaryCTA={{ text: 'Get in Touch', to: '/contact' }}
        secondaryCTA={{ text: 'Explore Services', to: '/services' }}
      />

      {/* Stats Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className="text-center animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="text-5xl md:text-6xl font-bold gradient-text mb-2">
                  {stat.number}
                </div>
                <div className="text-neutral-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="section-padding bg-neutral-50">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-neutral-900 mb-6">
                Your Trusted Partner in Financial Excellence
              </h2>
              <p className="text-lg text-neutral-600 mb-6">
                At AK Nair & Associates, we believe in delivering more than just numbers. 
                We provide strategic insights that drive business growth and ensure compliance 
                in an ever-evolving regulatory landscape.
              </p>
              <p className="text-lg text-neutral-600 mb-8">
                With over a decade of experience serving clients across multiple industries 
                and geographies, we combine local expertise with global best practices to 
                deliver exceptional value.
              </p>
              <Button to="/about" variant="primary">
                Learn More About Us
              </Button>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="h-48 bg-gradient-to-br from-primary-500 to-primary-700 rounded-2xl"></div>
                <div className="h-64 bg-gradient-to-br from-secondary-400 to-secondary-600 rounded-2xl"></div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="h-64 bg-gradient-to-br from-primary-600 to-primary-900 rounded-2xl"></div>
                <div className="h-48 bg-gradient-to-br from-secondary-500 to-secondary-700 rounded-2xl"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <SectionHeader
            subtitle="What We Offer"
            title="Comprehensive Professional Services"
            description="From audit and assurance to strategic advisory, we provide end-to-end solutions tailored to your business needs."
          />
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {servicesData.map((service, index) => (
              <Card
                key={service.id}
                className="animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardHeader>
                  <div className="text-5xl mb-4">{service.icon}</div>
                  <h3 className="text-2xl font-bold text-neutral-900 mb-2">
                    {service.title}
                  </h3>
                  <p className="text-neutral-600">
                    {service.shortDescription}
                  </p>
                </CardHeader>
                <CardBody>
                  <Link
                    to={`/services#${service.id}`}
                    className="text-primary-600 font-semibold hover:text-primary-700 inline-flex items-center group"
                  >
                    Learn More
                    <svg
                      className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                </CardBody>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button to="/services" variant="outline">
              View All Services
            </Button>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding gradient-bg text-white">
        <div className="container-custom">
          <SectionHeader
            subtitle="The AK Nair Difference"
            title="Why Choose Us"
            description="We stand out through our commitment to excellence, transparency, and innovation."
          />

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-secondary-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🤝</span>
              </div>
              <h3 className="text-2xl font-bold mb-3">Partner-Level Involvement</h3>
              <p className="text-neutral-200">
                Direct engagement with senior partners on every engagement ensures quality and accountability.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-secondary-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">💎</span>
              </div>
              <h3 className="text-2xl font-bold mb-3">Transparency</h3>
              <p className="text-neutral-200">
                Clear communication and honest pricing with no hidden costs or surprises.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-secondary-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">⚡</span>
              </div>
              <h3 className="text-2xl font-bold mb-3">Tech-Driven</h3>
              <p className="text-neutral-200">
                Leveraging cutting-edge technology for efficient and accurate service delivery.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-neutral-50">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-neutral-900 mb-6">
              Ready to Transform Your Business?
            </h2>
            <p className="text-xl text-neutral-600 mb-8">
              Let's discuss how we can help you achieve your financial and strategic goals.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button to="/contact" variant="primary">
                Schedule a Consultation
              </Button>
              <Button to="/services" variant="outline">
                Explore Our Services
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
