import React from 'react';
import Hero from '../components/ui/Hero';
import SectionHeader from '../components/ui/SectionHeader';
import Card, { CardHeader, CardBody } from '../components/ui/Card';

const Careers = () => {
  const openings = [
    {
      id: 1,
      title: 'Senior Auditor',
      department: 'Audit & Assurance',
      location: 'Dubai, UAE',
      type: 'Full-time',
      description: 'We are seeking an experienced Senior Auditor to join our growing audit team.'
    },
    {
      id: 2,
      title: 'Tax Consultant',
      department: 'Taxation',
      location: 'Dubai, UAE',
      type: 'Full-time',
      description: 'Join our tax team to provide expert advisory services to diverse clients.'
    },
    {
      id: 3,
      title: 'Business Advisory Associate',
      department: 'Advisory',
      location: 'Dubai, UAE',
      type: 'Full-time',
      description: 'Help businesses navigate complex challenges and achieve strategic goals.'
    },
  ];

  const benefits = [
    { icon: '💰', title: 'Competitive Salary', description: 'Market-leading compensation packages' },
    { icon: '📚', title: 'Learning & Development', description: 'Continuous professional development opportunities' },
    { icon: '🌍', title: 'Global Exposure', description: 'Work with clients across multiple countries' },
    { icon: '🏖️', title: 'Work-Life Balance', description: 'Flexible working arrangements and generous leave' },
    { icon: '🚀', title: 'Career Growth', description: 'Clear career progression paths' },
    { icon: '🤝', title: 'Collaborative Culture', description: 'Work in a supportive team environment' },
  ];

  return (
    <div>
      {/* Hero Section */}
      <Hero
        title="Join Our Team"
        description="Build your career with a firm that values excellence, innovation, and professional growth."
        primaryCTA={{ text: 'View Openings', href: '#openings' }}
        secondaryCTA={{ text: 'Contact HR', to: '/contact' }}
      />

      {/* Life at The Boardman */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <SectionHeader
            subtitle="Our Culture"
            title="Life at AK Nair & Associates"
            description="A workplace where talent thrives and careers flourish"
          />

          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h3 className="text-3xl font-bold text-neutral-900 mb-6">
                Why Work With Us?
              </h3>
              <p className="text-lg text-neutral-600 mb-6">
                At AK Nair & Associates, we believe our people are our greatest asset. 
                We foster a culture of continuous learning, collaboration, and innovation 
                where every team member can reach their full potential.
              </p>
              <p className="text-lg text-neutral-600 mb-6">
                Whether you're a seasoned professional or just starting your career, 
                you'll find opportunities to work on challenging projects, learn from 
                industry experts, and make a real impact for our clients.
              </p>
            </div>
            <div className="h-96 bg-gradient-to-br from-primary-600 to-primary-900 rounded-2xl"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <div
                key={benefit.title}
                className="text-center animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="text-5xl mb-4">{benefit.icon}</div>
                <h3 className="text-xl font-bold text-neutral-900 mb-2">
                  {benefit.title}
                </h3>
                <p className="text-neutral-600">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Current Openings */}
      <section id="openings" className="section-padding bg-neutral-50">
        <div className="container-custom">
          <SectionHeader
            subtitle="Join Us"
            title="Current Openings"
            description="Explore exciting career opportunities across our practice areas"
          />

          <div className="space-y-6 max-w-4xl mx-auto">
            {openings.map((job) => (
              <Card key={job.id}>
                <CardHeader>
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                    <div>
                      <h3 className="text-2xl font-bold text-neutral-900 mb-2">
                        {job.title}
                      </h3>
                      <div className="flex flex-wrap gap-3 text-sm">
                        <span className="px-3 py-1 bg-primary-50 text-primary-700 rounded-full font-medium">
                          {job.department}
                        </span>
                        <span className="flex items-center text-neutral-600">
                          <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                          </svg>
                          {job.location}
                        </span>
                        <span className="flex items-center text-neutral-600">
                          <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          {job.type}
                        </span>
                      </div>
                    </div>
                  </div>
                  <p className="text-neutral-600">{job.description}</p>
                </CardHeader>
                <CardBody>
                  <a
                    href={`mailto:careers@board-man.com?subject=Application for ${job.title}`}
                    className="btn btn-primary"
                  >
                    Apply Now
                  </a>
                </CardBody>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Internships */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <SectionHeader
            subtitle="For Students"
            title="Internship Opportunities"
            description="Gain valuable experience and kickstart your career in professional services"
          />

          <div className="max-w-3xl mx-auto">
            <div className="card p-8">
              <h3 className="text-2xl font-bold text-neutral-900 mb-4">
                Our Internship Program
              </h3>
              <p className="text-lg text-neutral-600 mb-6">
                Our internship program offers students and recent graduates the opportunity 
                to work on real client engagements alongside experienced professionals. 
                You'll gain hands-on experience in audit, tax, or advisory while building 
                valuable skills and industry connections.
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  'Work on actual client projects',
                  'Mentorship from senior professionals',
                  'Structured learning and development',
                  'Potential for full-time employment',
                  'Networking opportunities',
                ].map((item) => (
                  <li key={item} className="flex items-start">
                    <svg
                      className="w-6 h-6 text-primary-600 mr-3 flex-shrink-0"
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
              <a
                href="mailto:careers@board-man.com?subject=Internship Application"
                className="btn btn-primary"
              >
                Apply for Internship
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding gradient-bg text-white">
        <div className="container-custom text-center">
          <h2 className="text-4xl font-bold mb-6">
            Don't See the Right Position?
          </h2>
          <p className="text-xl text-neutral-200 mb-8 max-w-2xl mx-auto">
            We're always looking for talented individuals. Send us your CV and 
            we'll keep you in mind for future opportunities.
          </p>
          <a
            href="mailto:careers@board-man.com"
            className="btn btn-secondary"
          >
            Send Your CV
          </a>
        </div>
      </section>
    </div>
  );
};

export default Careers;
