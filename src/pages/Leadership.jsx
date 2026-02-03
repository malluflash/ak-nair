import React from 'react';
import Hero from '../components/ui/Hero';
import SectionHeader from '../components/ui/SectionHeader';
import Card, { CardHeader, CardBody } from '../components/ui/Card';
import { teamMembers } from '../data/team';

const Leadership = () => {
  return (
    <div>
      {/* Hero Section */}
      <Hero
        title="Leadership Team"
        description="Meet the experienced professionals who guide our firm's vision and deliver excellence to our clients."
        primaryCTA={{ text: 'Join Our Team', to: '/careers' }}
        secondaryCTA={{ text: 'Contact Us', to: '/contact' }}
      />

      {/* Team Members */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <SectionHeader
            subtitle="Our Leaders"
            title="Meet Our Leadership Team"
            description="Experienced professionals committed to your success"
          />

          <div className="grid md:grid-cols-2 gap-12">
            {teamMembers.map((member, index) => (
              <Card
                key={member.id}
                className="animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="h-80 bg-gradient-to-br from-primary-600 to-primary-900 flex items-end justify-center">
                  <div className="text-9xl pb-8">👤</div>
                </div>
                <CardHeader>
                  <h3 className="text-2xl font-bold text-neutral-900 mb-1">
                    {member.name}
                  </h3>
                  <p className="text-primary-600 font-semibold mb-4">
                    {member.title}
                  </p>
                  <p className="text-neutral-600 leading-relaxed mb-6">
                    {member.bio}
                  </p>

                  <div className="mb-6">
                    <h4 className="font-semibold text-neutral-900 mb-3 text-sm uppercase tracking-wide">
                      Areas of Expertise
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {member.expertise.map((skill) => (
                        <span
                          key={skill}
                          className="px-3 py-1 bg-primary-50 text-primary-700 rounded-full text-sm font-medium"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center space-x-4">
                    <a
                      href={`mailto:${member.email}`}
                      className="text-neutral-600 hover:text-primary-600 transition-colors"
                      title="Email"
                    >
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                        <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                      </svg>
                    </a>
                    <a
                      href={member.linkedin}
                      className="text-neutral-600 hover:text-primary-600 transition-colors"
                      title="LinkedIn"
                    >
                      <span className="text-xl">💼</span>
                    </a>
                  </div>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Culture */}
      <section className="section-padding gradient-bg text-white">
        <div className="container-custom">
          <SectionHeader
            subtitle="Our Culture"
            title="Why Our Team Excels"
            description="The values and principles that drive our success"
          />

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-secondary-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🎯</span>
              </div>
              <h3 className="text-2xl font-bold mb-3">Excellence</h3>
              <p className="text-neutral-200">
                We set the highest standards for ourselves and continuously invest in 
                professional development and certifications.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-secondary-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🤝</span>
              </div>
              <h3 className="text-2xl font-bold mb-3">Collaboration</h3>
              <p className="text-neutral-200">
                We believe in the power of teamwork and bring together diverse perspectives 
                to solve complex challenges.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-secondary-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">💡</span>
              </div>
              <h3 className="text-2xl font-bold mb-3">Innovation</h3>
              <p className="text-neutral-200">
                We embrace new technologies and methodologies to deliver better, 
                faster, and more efficient services.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-neutral-50">
        <div className="container-custom text-center">
          <h2 className="text-4xl font-bold text-neutral-900 mb-6">
            Want to Work With Our Team?
          </h2>
          <p className="text-xl text-neutral-600 mb-8 max-w-2xl mx-auto">
            Whether you're looking for professional services or considering a career 
            with us, we'd love to hear from you.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="/contact" className="btn btn-primary">
              Work With Us
            </a>
            <a href="/careers" className="btn btn-outline">
              Join Our Team
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Leadership;
