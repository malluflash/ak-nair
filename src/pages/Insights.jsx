import React from 'react';
import Hero from '../components/ui/Hero';
import SectionHeader from '../components/ui/SectionHeader';
import Card, { CardHeader, CardBody } from '../components/ui/Card';

const Insights = () => {
  const blogPosts = [
    {
      id: 1,
      title: 'Understanding Corporate Tax in the UAE',
      category: 'Taxation',
      date: 'December 15, 2024',
      excerpt: 'A comprehensive guide to the new corporate tax regime and what it means for your business.',
      readTime: '5 min read'
    },
    {
      id: 2,
      title: 'Best Practices for Financial Reporting',
      category: 'Audit & Assurance',
      date: 'December 10, 2024',
      excerpt: 'Essential tips for maintaining accurate and compliant financial records.',
      readTime: '7 min read'
    },
    {
      id: 3,
      title: 'Navigating Business Setup in Free Zones',
      category: 'Business Setup',
      date: 'December 5, 2024',
      excerpt: 'Everything you need to know about establishing your business in UAE free zones.',
      readTime: '6 min read'
    },
  ];

  const caseStudies = [
    {
      id: 1,
      title: 'Manufacturing Company Tax Optimization',
      industry: 'Manufacturing',
      result: '25% tax savings achieved through strategic restructuring'
    },
    {
      id: 2,
      title: 'Real Estate Audit & Compliance',
      industry: 'Real Estate',
      result: 'Successfully navigated complex regulatory requirements'
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <Hero
        title="Insights & Resources"
        description="Stay informed with the latest insights, case studies, and industry news from our experts."
        primaryCTA={{ text: 'Contact Us', to: '/contact' }}
      />

      {/* Blog Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <SectionHeader
            subtitle="From Our Experts"
            title="Latest Articles"
            description="Insights and analysis on tax, audit, and business advisory topics"
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post, index) => (
              <Card
                key={post.id}
                className="animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="h-48 bg-gradient-to-br from-primary-500 to-primary-800"></div>
                <CardHeader>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-semibold text-primary-600 uppercase tracking-wide">
                      {post.category}
                    </span>
                    <span className="text-xs text-neutral-500">{post.readTime}</span>
                  </div>
                  <h3 className="text-xl font-bold text-neutral-900 mb-2">
                    {post.title}
                  </h3>
                  <p className="text-sm text-neutral-500 mb-3">{post.date}</p>
                  <p className="text-neutral-600">
                    {post.excerpt}
                  </p>
                </CardHeader>
                <CardBody>
                  <a
                    href="#"
                    className="text-primary-600 font-semibold hover:text-primary-700 inline-flex items-center group"
                  >
                    Read More
                    <svg
                      className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </a>
                </CardBody>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="section-padding bg-neutral-50">
        <div className="container-custom">
          <SectionHeader
            subtitle="Success Stories"
            title="Case Studies"
            description="Real-world examples of how we've helped businesses succeed"
          />

          <div className="grid md:grid-cols-2 gap-8">
            {caseStudies.map((study, index) => (
              <Card
                key={study.id}
                className="animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardHeader>
                  <span className="text-xs font-semibold text-primary-600 uppercase tracking-wide mb-3 block">
                    {study.industry}
                  </span>
                  <h3 className="text-2xl font-bold text-neutral-900 mb-4">
                    {study.title}
                  </h3>
                  <div className="bg-primary-50 border-l-4 border-primary-600 p-4 rounded">
                    <p className="text-neutral-700 font-medium">
                      {study.result}
                    </p>
                  </div>
                </CardHeader>
                <CardBody>
                  <a
                    href="#"
                    className="text-primary-600 font-semibold hover:text-primary-700 inline-flex items-center group"
                  >
                    View Case Study
                    <svg
                      className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </a>
                </CardBody>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* News & Events */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <SectionHeader
            subtitle="Stay Updated"
            title="News & Events"
            description="Latest updates from AK Nair & Associates"
          />

          <div className="max-w-3xl mx-auto space-y-6">
            <div className="card p-6 flex items-start space-x-4">
              <div className="w-20 h-20 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <span className="text-3xl">📢</span>
              </div>
              <div>
                <h3 className="text-xl font-bold text-neutral-900 mb-2">
                  AK Nair & Associates Expands Services
                </h3>
                <p className="text-sm text-neutral-500 mb-2">December 20, 2024</p>
                <p className="text-neutral-600">
                  We're excited to announce the expansion of our advisory services to include 
                  specialized support for startups and emerging businesses.
                </p>
              </div>
            </div>

            <div className="card p-6 flex items-start space-x-4">
              <div className="w-20 h-20 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <span className="text-3xl">🎓</span>
              </div>
              <div>
                <h3 className="text-xl font-bold text-neutral-900 mb-2">
                  Upcoming Webinar: Tax Compliance 2025
                </h3>
                <p className="text-sm text-neutral-500 mb-2">January 15, 2025</p>
                <p className="text-neutral-600">
                  Join our experts for a comprehensive webinar on tax compliance requirements 
                  for the new fiscal year.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding gradient-bg text-white">
        <div className="container-custom text-center">
          <h2 className="text-4xl font-bold mb-6">
            Want to Stay Informed?
          </h2>
          <p className="text-xl text-neutral-200 mb-8 max-w-2xl mx-auto">
            Subscribe to our newsletter for the latest insights, updates, and expert guidance.
          </p>
          <div className="max-w-md mx-auto">
            <form className="flex gap-4">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg text-neutral-900 focus:outline-none focus:ring-2 focus:ring-secondary-500"
              />
              <button type="submit" className="btn btn-secondary">
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Insights;
