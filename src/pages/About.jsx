import React from 'react';
import Hero from '../components/ui/Hero';
import SectionHeader from '../components/ui/SectionHeader';
import { teamMembers } from '../data/team';

const About = () => {
  return (
    <div>
      {/* Hero Section */}
      <Hero
        title="About AK Nair & Associates"
        description="Building trust through expertise, integrity, and innovation since our inception."
        primaryCTA={{ text: 'Meet Our Team', href: '#team' }}
        secondaryCTA={{ text: 'Contact Us', to: '/contact' }}
      />

      {/* Corporate Profile */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <SectionHeader
            subtitle="Who We Are"
            title="Corporate Profile"
            description="A leading accounting and advisory firm serving businesses across the Middle East and beyond"
          />

          <div className="max-w-4xl mx-auto">
            <p className="text-lg text-neutral-600 leading-relaxed mb-6">
              AK Nair & Associates is a premier accounting, auditing, and business advisory firm 
              headquartered in Dubai, UAE. We specialize in providing comprehensive professional 
              services to businesses of all sizes across multiple industries and geographies.
            </p>
            <p className="text-lg text-neutral-600 leading-relaxed mb-6">
              Our firm combines deep local knowledge with international best practices to deliver 
              exceptional value to our clients. We pride ourselves on our partner-led approach, 
              ensuring that senior expertise is directly involved in every engagement.
            </p>
            <p className="text-lg text-neutral-600 leading-relaxed">
              With a strong presence in the UAE, India, Oman, and Singapore, we serve a diverse 
              clientele spanning manufacturing, shipping, real estate, healthcare, education, and more.
            </p>
          </div>
        </div>
      </section>

      {/* Founder's Story */}
      <section className="section-padding bg-neutral-50">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="w-full h-96 bg-gradient-to-br from-primary-600 to-primary-900 rounded-2xl"></div>
            </div>
            <div>
              <h2 className="text-4xl font-bold text-neutral-900 mb-4">
                Founder's Story
              </h2>
              <h3 className="text-2xl font-semibold text-primary-600 mb-6">
                Anand Krishnan - Founder & Director
              </h3>
              <p className="text-lg text-neutral-600 leading-relaxed mb-6">
                Anand Krishnan founded AK Nair & Associates with a vision to revolutionize 
                professional services in the region. With over 13 years of experience in audit, 
                taxation, and advisory services, Anand recognized the need for a firm that 
                combines technical excellence with genuine client partnership.
              </p>
              <p className="text-lg text-neutral-600 leading-relaxed mb-6">
                His philosophy is simple: clients deserve direct access to senior expertise, 
                transparent communication, and innovative solutions. This vision has shaped 
                every aspect of how the firm operates today.
              </p>
              <p className="text-lg text-neutral-600 leading-relaxed">
                Under his leadership, the firm has grown to serve over 100 clients across 
                10+ industries in 4 countries, while maintaining the personalized service 
                that sets us apart.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="card p-8">
              <div className="text-5xl mb-6">🎯</div>
              <h3 className="text-3xl font-bold text-neutral-900 mb-4">Our Vision</h3>
              <p className="text-lg text-neutral-600 leading-relaxed">
                To be the most trusted and innovative professional services firm in the region, 
                known for our commitment to excellence, integrity, and client success.
              </p>
            </div>
            <div className="card p-8">
              <div className="text-5xl mb-6">🚀</div>
              <h3 className="text-3xl font-bold text-neutral-900 mb-4">Our Mission</h3>
              <p className="text-lg text-neutral-600 leading-relaxed">
                To empower businesses with strategic insights and comprehensive solutions that 
                drive growth, ensure compliance, and create lasting value through partner-led 
                service and cutting-edge technology.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="section-padding bg-neutral-50">
        <div className="container-custom">
          <SectionHeader
            subtitle="How We Work"
            title="Our Unique Approach"
            description="What sets us apart in the professional services landscape"
          />

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-4xl">👥</span>
              </div>
              <h3 className="text-2xl font-bold text-neutral-900 mb-4">Client-Centric</h3>
              <p className="text-neutral-600">
                We take time to understand your business, industry, and unique challenges 
                to provide tailored solutions.
              </p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-4xl">📊</span>
              </div>
              <h3 className="text-2xl font-bold text-neutral-900 mb-4">Data-Driven</h3>
              <p className="text-neutral-600">
                Our recommendations are backed by thorough analysis and industry benchmarks 
                to ensure informed decision-making.
              </p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-4xl">🔄</span>
              </div>
              <h3 className="text-2xl font-bold text-neutral-900 mb-4">Continuous Support</h3>
              <p className="text-neutral-600">
                We're with you every step of the way, providing ongoing guidance and support 
                as your business evolves.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Strength in Numbers */}
      <section id="team" className="section-padding bg-white">
        <div className="container-custom">
          <SectionHeader
            subtitle="Team Diversity & Expertise"
            title="Strength in Numbers"
            description="Our diverse team brings together expertise from various disciplines and backgrounds"
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-5xl font-bold gradient-text mb-2">25+</div>
              <div className="text-neutral-600">Team Members</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold gradient-text mb-2">8</div>
              <div className="text-neutral-600">Chartered Accountants</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold gradient-text mb-2">15+</div>
              <div className="text-neutral-600">Certifications</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold gradient-text mb-2">10+</div>
              <div className="text-neutral-600">Nationalities</div>
            </div>
          </div>

          <div className="mt-16 text-center">
            <h3 className="text-3xl font-bold text-neutral-900 mb-6">
              Ready to work with us?
            </h3>
            <div className="flex flex-wrap justify-center gap-4">
              <a href="/leadership" className="btn btn-primary">
                Meet Our Leadership
              </a>
              <a href="/careers" className="btn btn-outline">
                Join Our Team
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
