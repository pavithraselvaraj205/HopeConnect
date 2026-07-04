import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Laptop, BookOpen, Coffee, Building, GraduationCap, ShieldCheck, ArrowRight, Sparkles } from 'lucide-react';
import { getStories } from '../services/successStory.service';

const LandingPage = () => {
  const [stories, setStories] = useState([]);

  useEffect(() => {
    const fetchStories = async () => {
      try {
        const response = await getStories();
        if (response.success) {
          setStories(response.data.slice(0, 3)); // show top 3
        }
      } catch (error) {
        console.error('Failed to load success stories', error);
      }
    };
    fetchStories();
  }, []);

  const categoryIcons = {
    'Financial Assistance': Coffee,
    'Books': BookOpen,
    'Laptop / Devices': Laptop,
    'Mentorship': ShieldCheck,
    'Food Assistance': Coffee,
    'Hostel Support': Building,
    'Course Sponsorship': GraduationCap,
    'Internship Referral': Sparkles,
  };

  return (
    <div className="bg-slate-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-primary-50 to-white py-20 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center rounded-full bg-primary-100 px-3 py-1 text-xs font-semibold text-primary-800 ring-1 ring-inset ring-primary-700/10 mb-6">
              Empowering Communities
            </span>
            <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-6xl">
              Connecting Hearts, <br />
              <span className="text-primary-600">Transforming Lives</span>
            </h1>
            <p className="mt-6 text-lg leading-8 text-slate-600 max-w-xl mx-auto">
              HopeConnect is a community support platform that bridges the gap between individuals seeking assistance and supporters ready to make an impact.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <Link
                to="/register"
                className="rounded-xl bg-primary-600 px-6 py-3.5 text-base font-semibold text-white shadow-md hover:bg-primary-500 transition-colors"
              >
                Join HopeConnect
              </Link>
              <Link
                to="/about"
                className="text-base font-semibold text-slate-700 hover:text-primary-600 flex items-center space-x-1"
              >
                <span>Learn more</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Support Categories Section */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Support Categories
            </h2>
            <p className="mt-4 text-slate-600">
              Unlike crowdfunding platforms, we support various types of assistance to enable comprehensive community backing.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {Object.keys(categoryIcons).map((catName) => {
              const IconComp = categoryIcons[catName];
              return (
                <div
                  key={catName}
                  className="relative group overflow-hidden rounded-2xl border border-slate-100 p-6 bg-slate-50/50 hover:bg-white hover:shadow-xl hover:border-primary-100 transition-all duration-300"
                >
                  <div className="inline-flex rounded-xl bg-primary-50 p-3 text-primary-600 group-hover:bg-primary-600 group-hover:text-white transition-colors duration-300">
                    <IconComp className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-slate-900">{catName}</h3>
                  <p className="mt-2 text-sm text-slate-500">
                    Submit requests or contribute resources for {catName.toLowerCase()} within your local community.
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Success Stories Preview */}
      {stories.length > 0 && (
        <section className="py-20 bg-slate-50">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                Impact Stories
              </h2>
              <p className="mt-4 text-slate-600">
                Witness how small offers of support create life-changing transformations.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              {stories.map((story) => (
                <div key={story.id} className="flex flex-col overflow-hidden rounded-2xl bg-white border border-slate-100 shadow-sm">
                  <div className="h-48 overflow-hidden bg-slate-100 flex items-center justify-center">
                    {story.imageUrl ? (
                      <img src={story.imageUrl} alt={story.title} className="h-full w-full object-cover" />
                    ) : (
                      <Heart className="h-12 w-12 text-primary-200" />
                    )}
                  </div>
                  <div className="flex-1 p-6">
                    <span className="text-xs font-semibold text-primary-600 uppercase tracking-wider">{story.categoryName}</span>
                    <h3 className="mt-2 text-lg font-bold text-slate-900">{story.title}</h3>
                    <p className="mt-3 text-slate-500 text-sm line-clamp-3">{story.description}</p>
                    <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 text-xs text-slate-400">
                      <span>Beneficiary: {story.beneficiaryName}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 text-center">
              <Link
                to="/success-stories"
                className="inline-flex items-center space-x-1 text-sm font-semibold text-primary-600 hover:text-primary-500"
              >
                <span>Read all success stories</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default LandingPage;
