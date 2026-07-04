import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { useForm } from 'react-hook-form';
import { Heart } from 'lucide-react';

const RegisterPage = () => {
  const { register: registerApi } = useAuth();
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = async (data) => {
    setErrorMsg('');
    setSuccessMsg('');
    setSubmitting(true);
    const result = await registerApi(data.email, data.password, data.name, data.role);
    setSubmitting(false);
    if (result.success) {
      setSuccessMsg('Registration successful! Redirecting to login page...');
      setTimeout(() => navigate('/login'), 2000);
    } else {
      setErrorMsg(result.error || 'Registration failed');
    }
  };

  return (
    <div className="flex min-h-[80vh] items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-slate-50">
      <div className="w-full max-w-md space-y-8 bg-white p-8 rounded-2xl border border-slate-100 shadow-xl">
        <div className="text-center">
          <Link to="/" className="inline-flex items-center space-x-2 text-primary-600">
            <Heart className="h-9 w-9 fill-current" />
            <span className="text-2xl font-bold tracking-tight text-slate-900">HopeConnect</span>
          </Link>
          <h2 className="mt-6 text-2xl font-bold tracking-tight text-slate-900">Create your account</h2>
          <p className="mt-2 text-sm text-slate-500">
            Or{' '}
            <Link to="/login" className="font-semibold text-primary-600 hover:text-primary-500">
              sign in to existing account
            </Link>
          </p>
        </div>

        {errorMsg && (
          <div className="rounded-lg bg-red-50 p-4 text-xs font-semibold text-red-800">
            {errorMsg}
          </div>
        )}

        {successMsg && (
          <div className="rounded-lg bg-green-50 p-4 text-xs font-semibold text-green-800">
            {successMsg}
          </div>
        )}

        <form className="mt-8 space-y-5" onSubmit={handleSubmit(onSubmit)}>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700">Full Name</label>
              <input
                {...register('name', { required: 'Name is required' })}
                type="text"
                className="mt-1 block w-full rounded-lg border border-slate-200 px-4 py-2.5 text-slate-900 focus:border-primary-500 focus:ring-1 focus:ring-primary-500"
                placeholder="John Doe"
              />
              {errors.name && <span className="text-xs text-red-500 mt-1 block">{errors.name.message}</span>}
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700">Email Address</label>
              <input
                {...register('email', { required: 'Email is required' })}
                type="email"
                className="mt-1 block w-full rounded-lg border border-slate-200 px-4 py-2.5 text-slate-900 focus:border-primary-500 focus:ring-1 focus:ring-primary-500"
                placeholder="you@example.com"
              />
              {errors.email && <span className="text-xs text-red-500 mt-1 block">{errors.email.message}</span>}
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700">Password</label>
              <input
                {...register('password', {
                  required: 'Password is required',
                  minLength: { value: 6, message: 'Password must be at least 6 characters' }
                })}
                type="password"
                className="mt-1 block w-full rounded-lg border border-slate-200 px-4 py-2.5 text-slate-900 focus:border-primary-500 focus:ring-1 focus:ring-primary-500"
                placeholder="••••••••"
              />
              {errors.password && <span className="text-xs text-red-500 mt-1 block">{errors.password.message}</span>}
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700">I want to...</label>
              <select
                {...register('role', { required: 'Role is required' })}
                className="mt-1 block w-full rounded-lg border border-slate-200 px-4 py-2.5 text-slate-900 focus:border-primary-500 focus:ring-1 focus:ring-primary-500"
              >
                <option value="BENEFICIARY">Request support (Beneficiary)</option>
                <option value="SUPPORTER">Offer support (Supporter)</option>
              </select>
              {errors.role && <span className="text-xs text-red-500 mt-1 block">{errors.role.message}</span>}
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-lg bg-primary-600 px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-primary-500 disabled:bg-primary-300 transition-colors"
          >
            {submitting ? 'Creating account...' : 'Create account'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default RegisterPage;
