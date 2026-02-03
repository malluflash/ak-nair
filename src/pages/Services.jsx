import React from 'react';
import Hero from '../components/ui/Hero';
import SectionHeader from '../components/ui/SectionHeader';
import Card, { CardHeader, CardBody } from '../components/ui/Card';
import { servicesData, competitiveAdvantages } from '../data/services';

const Services = () => {
  return (
    <div>
      {/* Hero Section */}
      <Hero
        title="Professional Services"
        description="Comprehensive solutions tailored to your business needs, delivered with expertise and integrity."
        primaryCTA={{ text: 'Get Quote', to: '/contact' }}
        secondaryCTA={{ text: 'View All Services', href: '#all-services' }}
      />

      {/* Services Overview */}
      <section id="all-services" className="section-padding bg-white">
        <div className="container-custom">
          <SectionHeader
            subtitle="What We Offer"
            title="Our Services"
            description="End-to-end professional services designed to support your business at every stage"
          />

          <div className="space-y-20">
            {servicesData.map((service, index) => (
              <div
                key={service.id}
                id={service.id}
                className={`grid lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}
              >
                <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                  <div className="text-6xl mb-6 animate-fade-in">{service.icon}</div>
                  <h3 className="text-4xl font-bold text-neutral-900 mb-4 animate-fade-in-up">
                    {service.title}
                  </h3>
                  <p className="text-lg text-neutral-600 mb-6 animate-fade-in-up animation-delay-200">
                    {service.description}
                  </p>
                  <div className="space-y-3 animate-fade-in-up animation-delay-400">
                    <h4 className="font-semibold text-neutral-900 mb-3">Key Services Include:</h4>
                    <ul className="grid grid-cols-2 gap-3">
                      {service.services.map((item) => (
                        <li key={item} className="flex items-start">
                          <svg
                            className="w-5 h-5 text-primary-600 mr-2 flex-shrink-0 mt-0.5"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          <span className="text-neutral-700">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                  <div className="h-96 bg-gradient-to-br from-primary-500 to-primary-800 rounded-2xl"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Competitive Advantage */}
      <section className="section-padding gradient-bg text-white">
        <div className="container-custom">
          <SectionHeader
            subtitle="Why Work With Us"
            title="Our Competitive Advantage"
            description="Discover what makes AK Nair & Associates the preferred choice for businesses"
          />

          <div className="grid md:grid-cols-3 gap-8">
            {competitiveAdvantages.map((advantage, index) => (
              <Card
                key={advantage.title}
                className="bg-white/10 backdrop-blur-md border border-white/20 text-white animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardHeader>
                  <div className="text-5xl mb-4">{advantage.icon}</div>
                  <h3 className="text-2xl font-bold mb-2">{advantage.title}</h3>
                  <p className="text-neutral-200">{advantage.description}</p>
                </CardHeader>
              </Card>
            ))}
          </div>

          <div className="mt-16 grid md:grid-cols-2 gap-8">
            <div className="card bg-white/10 backdrop-blur-md border border-white/20 p-8">
              <h3 className="text-2xl font-bold mb-4">Industry Expertise</h3>
              <p className="text-neutral-200 mb-4">
                Our team has deep experience across manufacturing, shipping, real estate, 
                healthcare, education, and more. We understand the unique challenges and 
                opportunities in each sector.
              </p>
            </div>
            <div className="card bg-white/10 backdrop-blur-md border border-white/20 p-8">
              <h3 className="text-2xl font-bold mb-4">Global Reach</h3>
              <p className="text-neutral-200 mb-4">
                With presence in UAE, India, Oman, and Singapore, we provide seamless 
                support for businesses operating across borders, ensuring compliance 
                and efficiency.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-neutral-50">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-neutral-900 mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-xl text-neutral-600 mb-8">
              Let's discuss how our services can help your business thrive.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a href="/contact" className="btn btn-primary">
                Request a Consultation
              </a>
              <a href="/about" className="btn btn-outline">
                Learn More About Us
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
