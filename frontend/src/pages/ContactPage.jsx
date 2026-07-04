import React, { useState } from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';

const ContactPage = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="bg-slate-50 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center mb-16">
          <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
            Contact HopeConnect
          </h1>
          <p className="mt-4 text-lg text-slate-600">
            Have questions about verification, support channels, or partnerships? Get in touch.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
          <div className="space-y-6 lg:col-span-1">
            <div className="bg-white p-6 rounded-xl border border-slate-100 flex items-start space-x-4 shadow-sm">
              <div className="rounded-lg bg-primary-50 p-3 text-primary-600">
                <Mail className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900">Email Us</h3>
                <p className="text-sm text-slate-500 mt-1">support@hopeconnect.com</p>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl border border-slate-100 flex items-start space-x-4 shadow-sm">
              <div className="rounded-lg bg-primary-50 p-3 text-primary-600">
                <Phone className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900">Call Us</h3>
                <p className="text-sm text-slate-500 mt-1">+1 (555) 123-4567</p>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl border border-slate-100 flex items-start space-x-4 shadow-sm">
              <div className="rounded-lg bg-primary-50 p-3 text-primary-600">
                <MapPin className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900">Our Office</h3>
                <p className="text-sm text-slate-500 mt-1">100 Heartway Ave, Silicon Valley, CA</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm lg:col-span-2">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">Send Us a Message</h2>
            {submitted ? (
              <div className="rounded-lg bg-green-50 p-4 text-green-800 text-sm font-medium">
                Thank you for your message! Our team will get back to you shortly.
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700">Full Name</label>
                    <input
                      required
                      type="text"
                      className="mt-2 block w-full rounded-lg border border-slate-200 px-4 py-2.5 text-slate-900 focus:border-primary-500 focus:ring-1 focus:ring-primary-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700">Email Address</label>
                    <input
                      required
                      type="email"
                      className="mt-2 block w-full rounded-lg border border-slate-200 px-4 py-2.5 text-slate-900 focus:border-primary-500 focus:ring-1 focus:ring-primary-500"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700">Subject</label>
                  <input
                    required
                    type="text"
                    className="mt-2 block w-full rounded-lg border border-slate-200 px-4 py-2.5 text-slate-900 focus:border-primary-500 focus:ring-1 focus:ring-primary-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700">Message</label>
                  <textarea
                    required
                    rows={4}
                    className="mt-2 block w-full rounded-lg border border-slate-200 px-4 py-2.5 text-slate-900 focus:border-primary-500 focus:ring-1 focus:ring-primary-500"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full rounded-lg bg-primary-600 px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-primary-500"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
