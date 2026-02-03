import React, { useState } from 'react';
import Hero from '../components/ui/Hero';
import SectionHeader from '../components/ui/SectionHeader';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Form submission logic would go here
    console.log('Form submitted:', formData);
    alert('Thank you for your message! We will get back to you shortly.');
    setFormData({
      name: '',
      email: '',
      phone: '',
      company: '',
      service: '',
      message: ''
    });
  };

  return (
    <div>
      {/* Hero Section */}
      <Hero
        title="Get in Touch"
        description="Ready to partner with us? We'd love to hear from you and discuss how we can help your business succeed."
        className="min-h-[400px]"
      />

      {/* Contact Information */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-3 gap-8 mb-16">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-neutral-900 mb-2">Visit Us</h3>
              <p className="text-neutral-600">
                Dubai, UAE
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-neutral-900 mb-2">Call Us</h3>
              <a href="tel:+971557477855" className="text-primary-600 hover:text-primary-700 font-medium">
                +971 55 747 7855
              </a>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-neutral-900 mb-2">Email Us</h3>
              <a href="mailto:anand@ak-nair.com" className="text-primary-600 hover:text-primary-700 font-medium">
                anand@ak-nair.com
              </a>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <SectionHeader
                title="Send Us a Message"
                description="Fill out the form below and we'll get back to you within 24 hours"
                centered={false}
              />

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-neutral-700 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-neutral-300 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none transition-colors"
                      placeholder="John Doe"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-neutral-700 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-neutral-300 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none transition-colors"
                      placeholder="john@company.com"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-neutral-700 mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-neutral-300 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none transition-colors"
                      placeholder="+971 XX XXX XXXX"
                    />
                  </div>

                  <div>
                    <label htmlFor="company" className="block text-sm font-medium text-neutral-700 mb-2">
                      Company Name
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-neutral-300 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none transition-colors"
                      placeholder="Your Company"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="service" className="block text-sm font-medium text-neutral-700 mb-2">
                    Service Interested In
                  </label>
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-neutral-300 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none transition-colors"
                  >
                    <option value="">Select a service</option>
                    <option value="audit">Audit & Assurance</option>
                    <option value="taxation">Taxation</option>
                    <option value="business-setup">Business Setup</option>
                    <option value="advisory">Advisory & Corporate Finance</option>
                    <option value="bookkeeping">Bookkeeping & Accounting</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-neutral-700 mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    rows="6"
                    className="w-full px-4 py-3 rounded-lg border border-neutral-300 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none transition-colors resize-none"
                    placeholder="Tell us about your needs..."
                  ></textarea>
                </div>

                <button type="submit" className="btn btn-primary w-full md:w-auto">
                  Send Message
                </button>
              </form>
            </div>

            {/* Map & Additional Info */}
            <div>
              <div className="sticky top-24">
                <div className="mb-8">
                  <h3 className="text-2xl font-bold text-neutral-900 mb-4">Office Hours</h3>
                  <div className="space-y-2 text-neutral-600">
                    <p className="flex justify-between">
                      <span className="font-medium">Monday - Friday:</span>
                      <span>9:00 AM - 6:00 PM</span>
                    </p>
                    <p className="flex justify-between">
                      <span className="font-medium">Saturday:</span>
                      <span>By Appointment</span>
                    </p>
                    <p className="flex justify-between">
                      <span className="font-medium">Sunday:</span>
                      <span>Closed</span>
                    </p>
                  </div>
                </div>

                {/* Google Maps Placeholder */}
                <div className="rounded-2xl overflow-hidden shadow-lg mb-8">
                  <div className="h-80 bg-gradient-to-br from-primary-500 to-primary-800 flex items-center justify-center text-white">
                    <div className="text-center">
                      <svg className="w-16 h-16 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      <p className="text-lg font-semibold">Dubai, UAE</p>
                      <p className="text-sm text-neutral-200 mt-2">Google Maps integration</p>
                    </div>
                  </div>
                </div>

                {/* Quick CTA */}
                <div className="card p-6 bg-primary-50 border-2 border-primary-100">
                  <h3 className="text-xl font-bold text-neutral-900 mb-3">
                    Need Immediate Assistance?
                  </h3>
                  <p className="text-neutral-600 mb-4">
                    For urgent matters, give us a call and speak directly with a member of our team.
                  </p>
                  <a href="tel:+971557477855" className="btn btn-primary w-full">
                    Call Now
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Other Offices */}
      <section className="section-padding bg-neutral-50">
        <div className="container-custom">
          <SectionHeader
            subtitle="Global Network"
            title="Our Other Offices"
            description="Connect with us across our international locations"
          />

          <div className="grid md:grid-cols-3 gap-8">
            <div className="card p-6">
              <div className="text-4xl mb-3">🇮🇳</div>
              <h3 className="text-xl font-bold text-neutral-900 mb-2">India</h3>
              <p className="text-neutral-600 text-sm mb-3">
                Mumbai, Bangalore, Delhi
              </p>
              <a href="mailto:india@ak-nair.com" className="text-primary-600 hover:text-primary-700 text-sm font-medium">
                india@ak-nair.com
              </a>
            </div>

            <div className="card p-6">
              <div className="text-4xl mb-3">🇴🇲</div>
              <h3 className="text-xl font-bold text-neutral-900 mb-2">Oman</h3>
              <p className="text-neutral-600 text-sm mb-3">
                Muscat
              </p>
              <a href="mailto:oman@ak-nair.com" className="text-primary-600 hover:text-primary-700 text-sm font-medium">
                oman@ak-nair.com
              </a>
            </div>

            <div className="card p-6">
              <div className="text-4xl mb-3">🇸🇬</div>
              <h3 className="text-xl font-bold text-neutral-900 mb-2">Singapore</h3>
              <p className="text-neutral-600 text-sm mb-3">
                Singapore
              </p>
              <a href="mailto:singapore@ak-nair.com" className="text-primary-600 hover:text-primary-700 text-sm font-medium">
                singapore@ak-nair.com
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
