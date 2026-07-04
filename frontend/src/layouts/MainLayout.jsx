import React, { useState } from 'react';
import { Link, useNavigate, Outlet } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { Heart, Menu, X, LogOut } from 'lucide-react';

const MainLayout = () => {
  const { user, logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link to="/" className="flex items-center space-x-2 text-primary-600">
            <Heart className="h-7 w-7 fill-current" />
            <span className="text-xl font-bold tracking-tight text-slate-900">
              Hope<span className="text-primary-600">Connect</span>
            </span>
          </Link>

          <nav className="hidden items-center space-x-8 md:flex">
            <Link to="/" className="text-sm font-medium text-slate-600 hover:text-primary-600 transition-colors">
              Home
            </Link>
            <Link to="/about" className="text-sm font-medium text-slate-600 hover:text-primary-600 transition-colors">
              About Us
            </Link>
            <Link to="/success-stories" className="text-sm font-medium text-slate-600 hover:text-primary-600 transition-colors">
              Success Stories
            </Link>
            <Link to="/contact" className="text-sm font-medium text-slate-600 hover:text-primary-600 transition-colors">
              Contact
            </Link>
          </nav>

          <div className="hidden items-center space-x-4 md:flex">
            {user ? (
              <>
                <Link
                  to="/dashboard"
                  className="rounded-lg bg-primary-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-primary-500 transition-colors"
                >
                  Dashboard
                </Link>
                <button
                  onClick={handleLogout}
                  className="flex items-center space-x-1 rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
                >
                  <LogOut className="h-4 w-4" />
                  <span>Logout</span>
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="text-sm font-semibold text-slate-700 hover:text-primary-600 transition-colors"
                >
                  Log in
                </Link>
                <Link
                  to="/register"
                  className="rounded-lg bg-primary-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-primary-500 transition-colors"
                >
                  Get Started
                </Link>
              </>
            )}
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900 md:hidden"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="border-t border-slate-200 bg-white px-4 py-3 md:hidden space-y-3">
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className="block rounded-lg px-3 py-2 text-base font-medium text-slate-700 hover:bg-slate-50 hover:text-primary-600"
            >
              Home
            </Link>
            <Link
              to="/about"
              onClick={() => setMobileMenuOpen(false)}
              className="block rounded-lg px-3 py-2 text-base font-medium text-slate-700 hover:bg-slate-50 hover:text-primary-600"
            >
              About Us
            </Link>
            <Link
              to="/success-stories"
              onClick={() => setMobileMenuOpen(false)}
              className="block rounded-lg px-3 py-2 text-base font-medium text-slate-700 hover:bg-slate-50 hover:text-primary-600"
            >
              Success Stories
            </Link>
            <Link
              to="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="block rounded-lg px-3 py-2 text-base font-medium text-slate-700 hover:bg-slate-50 hover:text-primary-600"
            >
              Contact
            </Link>
            <hr className="border-slate-200" />
            {user ? (
              <div className="space-y-2">
                <Link
                  to="/dashboard"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block rounded-lg bg-primary-600 px-3 py-2 text-center text-base font-semibold text-white shadow-sm hover:bg-primary-500"
                >
                  Dashboard
                </Link>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    handleLogout();
                  }}
                  className="flex w-full items-center justify-center space-x-1 rounded-lg border border-slate-200 px-3 py-2 text-base font-semibold text-slate-700 hover:bg-slate-50"
                >
                  <LogOut className="h-5 w-5" />
                  <span>Logout</span>
                </button>
              </div>
            ) : (
              <div className="space-y-2">
                <Link
                  to="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block rounded-lg px-3 py-2 text-center text-base font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Log in
                </Link>
                <Link
                  to="/register"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block rounded-lg bg-primary-600 px-3 py-2 text-center text-base font-semibold text-white shadow-sm hover:bg-primary-500"
                >
                  Get Started
                </Link>
              </div>
            )}
          </div>
        )}
      </header>

      <main className="flex-grow">
        <Outlet />
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0 text-slate-500 text-sm">
          <div className="flex items-center space-x-2">
            <Heart className="h-5 w-5 text-primary-500 fill-current" />
            <span className="font-semibold text-slate-900">HopeConnect</span>
          </div>
          <div>© {new Date().getFullYear()} HopeConnect Community Support Platform. All rights reserved.</div>
          <div className="flex space-x-6">
            <Link to="/about" className="hover:text-primary-600">About</Link>
            <Link to="/contact" className="hover:text-primary-600">Contact</Link>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default MainLayout;
