import React from 'react';
import { ShieldCheck, Heart, Users, Award } from 'lucide-react';

const AboutPage = () => {
  return (
    <div className="bg-slate-50 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center mb-16">
          <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
            About HopeConnect
          </h1>
          <p className="mt-4 text-lg text-slate-600">
            A specialized support portal engineered to build strong community relationships.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
          <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Our Vision</h2>
            <p className="text-slate-600 leading-relaxed">
              We envision a world where no student drops out due to fees, no student fails due to lacking a device, and no individual remains unguided due to a lack of mentorship. We aim to unleash the potential of community goodwill.
            </p>
          </div>
          <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Our Mission</h2>
            <p className="text-slate-600 leading-relaxed">
              To provide a safe, verified, and transparent portal where beneficiaries can upload supporting documentation and seek assistance across diverse categories, while supporters can easily choose requests to fulfill.
            </p>
          </div>
        </div>

        <div className="text-center">
          <h2 className="text-3xl font-bold text-slate-900 mb-12">Core Principles</h2>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div className="bg-white p-6 rounded-xl border border-slate-100">
              <div className="inline-flex rounded-full bg-primary-50 p-3 text-primary-600 mb-4">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Verification</h3>
              <p className="mt-2 text-sm text-slate-500">Document uploads verified by administrators to prevent duplicate and false requests.</p>
            </div>
            <div className="bg-white p-6 rounded-xl border border-slate-100">
              <div className="inline-flex rounded-full bg-primary-50 p-3 text-primary-600 mb-4">
                <Heart className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Diversity</h3>
              <p className="mt-2 text-sm text-slate-500">Providing more than financial assistance; we support books, mentorship, device donation, and references.</p>
            </div>
            <div className="bg-white p-6 rounded-xl border border-slate-100">
              <div className="inline-flex rounded-full bg-primary-50 p-3 text-primary-600 mb-4">
                <Users className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Direct Connect</h3>
              <p className="mt-2 text-sm text-slate-500">Connecting seekers directly with willing supporters without broker commissions or hidden fees.</p>
            </div>
            <div className="bg-white p-6 rounded-xl border border-slate-100">
              <div className="inline-flex rounded-full bg-primary-50 p-3 text-primary-600 mb-4">
                <Award className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Impact Tracking</h3>
              <p className="mt-2 text-sm text-slate-500">Monitoring status transitions and archiving real success stories to show proof of support.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
