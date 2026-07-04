import React from 'react';
import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';

const NotFoundPage = () => {
  return (
    <div className="flex h-[80vh] flex-col items-center justify-center text-center px-4 bg-slate-50">
      <div className="rounded-full bg-primary-50 p-6 text-primary-600 mb-6">
        <Heart className="h-16 w-16" />
      </div>
      <h1 className="text-6xl font-extrabold text-slate-900 tracking-tight">404</h1>
      <p className="mt-4 text-xl font-bold text-slate-800">Page Not Found</p>
      <p className="mt-2 text-slate-500 text-sm max-w-sm">The page you are looking for doesn't exist or has been moved to another section.</p>
      <Link
        to="/"
        className="mt-8 rounded-xl bg-primary-600 px-6 py-3 text-sm font-semibold text-white hover:bg-primary-500 transition-colors shadow-md"
      >
        Go Back Home
      </Link>
    </div>
  );
};

export default NotFoundPage;
