import React from 'react';
import Hero from '../components/ui/Hero';
import SectionHeader from '../components/ui/SectionHeader';
import Card, { CardHeader, CardBody } from '../components/ui/Card';
import { sectorsData } from '../data/sectors';

const Sectors = () => {
  return (
    <div>
      {/* Hero Section */}
      <Hero
        title="Industry Sectors"
        description="Specialized expertise across diverse industries, delivering tailored solutions that drive success."
        primaryCTA={{ text: 'Contact Us', to: '/contact' }}
      />

      {/* Sectors Grid */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <SectionHeader
            subtitle="Industries We Serve"
            title="Sector Expertise"
            description="Deep industry knowledge combined with professional services excellence"
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {sectorsData.map((sector, index) => (
              <Card
                key={sector.id}
                className="animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardHeader>
                  <div className="text-5xl mb-4">{sector.icon}</div>
                  <h3 className="text-2xl font-bold text-neutral-900 mb-3">
                    {sector.name}
                  </h3>
                  <p className="text-neutral-600 mb-4">
                    {sector.description}
                  </p>
                </CardHeader>
                <CardBody>
                  <h4 className="font-semibold text-neutral-900 mb-3 text-sm uppercase tracking-wide">
                    Key Services
                  </h4>
                  <ul className="space-y-2">
                    {sector.keyServices.map((service) => (
                      <li key={service} className="flex items-start text-sm">
                        <svg
                          className="w-4 h-4 text-primary-600 mr-2 flex-shrink-0 mt-0.5"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="text-neutral-700">{service}</span>
                      </li>
                    ))}
                  </ul>
                </CardBody>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Cross-Industry Capabilities */}
      <section className="section-padding bg-neutral-50">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-neutral-900 mb-6">
                Cross-Industry Excellence
              </h2>
              <p className="text-lg text-neutral-600 mb-6">
                While we specialize across multiple sectors, our cross-industry experience 
                allows us to bring innovative insights and best practices from one industry 
                to another, giving our clients a competitive edge.
              </p>
              <p className="text-lg text-neutral-600 mb-8">
                Our sector-agnostic services in audit, tax, and advisory ensure that businesses 
                in any industry can benefit from our expertise while receiving industry-specific 
                guidance where it matters most.
              </p>
              <a href="/services" className="btn btn-primary">
                Explore Our Services
              </a>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="card p-6 text-center">
                  <div className="text-3xl mb-2">🏭</div>
                  <div className="text-sm font-semibold">Manufacturing</div>
                </div>
                <div className="card p-6 text-center">
                  <div className="text-3xl mb-2">🚢</div>
                  <div className="text-sm font-semibold">Shipping</div>
                </div>
                <div className="card p-6 text-center">
                  <div className="text-3xl mb-2">🏗️</div>
                  <div className="text-sm font-semibold">Real Estate</div>
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="card p-6 text-center">
                  <div className="text-3xl mb-2">🏥</div>
                  <div className="text-sm font-semibold">Healthcare</div>
                </div>
                <div className="card p-6 text-center">
                  <div className="text-3xl mb-2">🎓</div>
                  <div className="text-sm font-semibold">Education</div>
                </div>
                <div className="card p-6 text-center">
                  <div className="text-3xl mb-2">🚀</div>
                  <div className="text-sm font-semibold">Startups</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding gradient-bg text-white">
        <div className="container-custom text-center">
          <h2 className="text-4xl font-bold mb-6">
            Don't See Your Industry Listed?
          </h2>
          <p className="text-xl text-neutral-200 mb-8 max-w-2xl mx-auto">
            We work with businesses across all sectors. Contact us to discuss 
            how we can support your specific industry needs.
          </p>
          <a href="/contact" className="btn btn-secondary">
            Get in Touch
          </a>
        </div>
      </section>
    </div>
  );
};

export default Sectors;
