import React from 'react';
import Hero from '../components/ui/Hero';
import SectionHeader from '../components/ui/SectionHeader';
import Card, { CardHeader, CardBody } from '../components/ui/Card';

const International = () => {
  const offices = [
    {
      id: 'uae',
      country: 'United Arab Emirates',
      city: 'Dubai',
      icon: '🇦🇪',
      description: 'Our headquarters and largest practice, serving clients across the Emirates.',
      address: 'Dubai, UAE',
      phone: '+971 55 747 7855',
      email: 'dubai@board-man.com',
      services: ['Full Service Practice', 'Corporate Tax', 'Audit & Assurance', 'Business Setup']
    },
    {
      id: 'india',
      country: 'India',
      city: 'Multiple Locations',
      icon: '🇮🇳',
      description: 'Supporting businesses with India expansion and compliance requirements.',
      address: 'Mumbai, Bangalore, Delhi',
      phone: '+91 XXX XXX XXXX',
      email: 'india@board-man.com',
      services: ['Tax Advisory', 'Compliance', 'Audit Services', 'Business Advisory']
    },
    {
      id: 'oman',
      country: 'Oman',
      city: 'Muscat',
      icon: '🇴🇲',
      description: 'Comprehensive professional services for businesses operating in Oman.',
      address: 'Muscat, Oman',
      phone: '+968 XXX XXXXX',
      email: 'oman@board-man.com',
      services: ['Tax Compliance', 'Audit', 'Advisory', 'Corporate Services']
    },
    {
      id: 'singapore',
      country: 'Singapore',
      city: 'Singapore',
      icon: '🇸🇬',
      description: 'Asia-Pacific hub providing regional support and expertise.',
      address: 'Singapore',
      phone: '+65 XXXX XXXX',
      email: 'singapore@board-man.com',
      services: ['Regional Coordination', 'Tax Planning', 'Advisory', 'Compliance']
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <Hero
        title="Global Presence"
        description="Local expertise with international reach across the Middle East, Asia, and beyond."
        primaryCTA={{ text: 'Contact Us', to: '/contact' }}
      />

      {/* Global Overview */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <SectionHeader
            subtitle="International Network"
            title="Serving Clients Worldwide"
            description="Seamless cross-border support for your business needs"
          />

          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h3 className="text-3xl font-bold text-neutral-900 mb-6">
                Think Global, Act Local
              </h3>
              <p className="text-lg text-neutral-600 mb-6">
                Our international network enables us to provide seamless support for businesses 
                operating across multiple jurisdictions. We combine deep local knowledge with 
                international best practices to ensure compliance and optimize operations.
              </p>
              <p className="text-lg text-neutral-600 mb-6">
                Whether you're expanding into new markets, managing cross-border transactions, 
                or navigating international tax regulations, our team is here to help.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-4 bg-primary-50 rounded-lg">
                  <div className="text-3xl font-bold text-primary-600 mb-1">4</div>
                  <div className="text-sm text-neutral-600">Countries</div>
                </div>
                <div className="text-center p-4 bg-primary-50 rounded-lg">
                  <div className="text-3xl font-bold text-primary-600 mb-1">7</div>
                  <div className="text-sm text-neutral-600">Office Locations</div>
                </div>
              </div>
            </div>
            <div className="h-96 bg-gradient-to-br from-primary-600 to-primary-900 rounded-2xl"></div>
          </div>
        </div>
      </section>

      {/* Office Locations */}
      <section className="section-padding bg-neutral-50">
        <div className="container-custom">
          <SectionHeader
            subtitle="Our Offices"
            title="Where We Operate"
            description="Connect with us across our international locations"
          />

          <div className="grid md:grid-cols-2 gap-8">
            {offices.map((office, index) => (
              <Card
                key={office.id}
                id={office.id}
                className="animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardHeader>
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <div className="text-5xl mb-3">{office.icon}</div>
                      <h3 className="text-2xl font-bold text-neutral-900 mb-1">
                        {office.country}
                      </h3>
                      <p className="text-lg text-primary-600 font-semibold mb-3">
                        {office.city}
                      </p>
                    </div>
                  </div>
                  
                  <p className="text-neutral-600 mb-6">
                    {office.description}
                  </p>

                  <div className="space-y-3 mb-6">
                    <div className="flex items-start">
                      <svg className="w-5 h-5 text-primary-600 mr-3 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      <span className="text-neutral-700">{office.address}</span>
                    </div>
                    <div className="flex items-start">
                      <svg className="w-5 h-5 text-primary-600 mr-3 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                      <span className="text-neutral-700">{office.phone}</span>
                    </div>
                    <div className="flex items-start">
                      <svg className="w-5 h-5 text-primary-600 mr-3 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                      <a href={`mailto:${office.email}`} className="text-primary-600 hover:text-primary-700">
                        {office.email}
                      </a>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-neutral-900 mb-3 text-sm uppercase tracking-wide">
                      Services Available
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {office.services.map((service) => (
                        <span
                          key={service}
                          className="px-3 py-1 bg-primary-50 text-primary-700 rounded-full text-sm"
                        >
                          {service}
                        </span>
                      ))}
                    </div>
                  </div>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Cross-Border Services */}
      <section className="section-padding gradient-bg text-white">
        <div className="container-custom">
          <SectionHeader
            subtitle="International Services"
            title="Cross-Border Expertise"
            description="Navigating complexity across jurisdictions"
          />

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-secondary-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🌐</span>
              </div>
              <h3 className="text-2xl font-bold mb-3">International Tax</h3>
              <p className="text-neutral-200">
                Navigate complex cross-border tax regulations and optimize your global tax position.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-secondary-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🔄</span>
              </div>
              <h3 className="text-2xl font-bold mb-3">Transfer Pricing</h3>
              <p className="text-neutral-200">
                Ensure compliance with transfer pricing regulations across all jurisdictions.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-secondary-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🚀</span>
              </div>
              <h3 className="text-2xl font-bold mb-3">Market Entry</h3>
              <p className="text-neutral-200">
                Strategic support for businesses expanding into new international markets.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-white">
        <div className="container-custom text-center">
          <h2 className="text-4xl font-bold text-neutral-900 mb-6">
            Ready to Expand Internationally?
          </h2>
          <p className="text-xl text-neutral-600 mb-8 max-w-2xl mx-auto">
            Let our international team help you navigate cross-border complexities 
            and seize global opportunities.
          </p>
          <a href="/contact" className="btn btn-primary">
            Discuss Your International Needs
          </a>
        </div>
      </section>
    </div>
  );
};

export default International;
