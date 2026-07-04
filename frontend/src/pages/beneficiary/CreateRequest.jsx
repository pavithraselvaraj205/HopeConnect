import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { getCategories, createRequest } from '../../services/request.service';
import { PlusCircle, ArrowLeft, CheckCircle } from 'lucide-react';

const CreateRequest = () => {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [successMsg, setSuccessMsg] = useState('');
  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: { urgencyLevel: 'MEDIUM' }
  });

  useEffect(() => {
    const fetchCats = async () => {
      try {
        const response = await getCategories();
        if (response.success) setCategories(response.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchCats();
  }, []);

  const onSubmit = async (data) => {
    setSuccessMsg('');
    try {
      const payload = {
        ...data,
        requiredAmount: data.requiredAmount ? parseFloat(data.requiredAmount) : null
      };
      const response = await createRequest(payload);
      if (response.success) {
        setSuccessMsg('Support request created successfully!');
        setTimeout(() => navigate('/dashboard'), 2000);
      }
    } catch (err) {
      alert(err.message || 'Failed to create support request');
    }
  };

  if (loading) {
    return <div className="text-center py-12">Loading categories...</div>;
  }

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex items-center justify-between border-b border-slate-200 pb-4">
        <button
          onClick={() => navigate('/dashboard')}
          className="inline-flex items-center space-x-1 text-sm font-semibold text-slate-500 hover:text-slate-900"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Dashboard</span>
        </button>
      </div>

      {successMsg && (
        <div className="rounded-lg bg-green-50 p-4 text-sm font-semibold text-green-800 flex items-center space-x-2">
          <CheckCircle className="h-5 w-5" />
          <span>{successMsg}</span>
        </div>
      )}

      <div className="bg-white rounded-2xl border border-slate-100 p-8 shadow-sm max-w-2xl mx-auto">
        <div className="flex items-center space-x-2 mb-8">
          <PlusCircle className="h-6 w-6 text-primary-600" />
          <h2 className="text-xl font-bold text-slate-900">Create Support Request</h2>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-slate-700">Request Title</label>
            <input
              {...register('title', { required: 'Title is required' })}
              type="text"
              className="mt-2 block w-full rounded-lg border border-slate-200 px-4 py-2.5 text-slate-900"
              placeholder="e.g. Funding Needed for Semester 2 College Fees"
            />
            {errors.title && <span className="text-xs text-red-500 mt-1 block">{errors.title.message}</span>}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-slate-700">Category</label>
              <select
                {...register('categoryId', { required: 'Category is required' })}
                className="mt-2 block w-full rounded-lg border border-slate-200 px-4 py-2.5 text-slate-900"
              >
                <option value="">-- Select Category --</option>
                {categories.map(cat => (
                  <option key={cat.id} value={cat.id}>{cat.name}</option>
                ))}
              </select>
              {errors.categoryId && <span className="text-xs text-red-500 mt-1 block">{errors.categoryId.message}</span>}
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700">Urgency Level</label>
              <select
                {...register('urgencyLevel', { required: 'Urgency is required' })}
                className="mt-2 block w-full rounded-lg border border-slate-200 px-4 py-2.5 text-slate-900"
              >
                <option value="LOW">Low urgency</option>
                <option value="MEDIUM">Medium urgency</option>
                <option value="HIGH">High urgency</option>
                <option value="CRITICAL">Critical urgency</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-slate-700">Required Amount (Optional)</label>
              <input
                {...register('requiredAmount')}
                type="number"
                step="0.01"
                className="mt-2 block w-full rounded-lg border border-slate-200 px-4 py-2.5 text-slate-900"
                placeholder="e.g. 500"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700">Required Item (Optional)</label>
              <input
                {...register('requiredItem')}
                type="text"
                className="mt-2 block w-full rounded-lg border border-slate-200 px-4 py-2.5 text-slate-900"
                placeholder="e.g. Dell Core i5 Laptop"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700">Location</label>
            <input
              {...register('location', { required: 'Location is required' })}
              type="text"
              className="mt-2 block w-full rounded-lg border border-slate-200 px-4 py-2.5 text-slate-900"
              placeholder="e.g. New York, NY"
            />
            {errors.location && <span className="text-xs text-red-500 mt-1 block">{errors.location.message}</span>}
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700">Description / Explanatory Note</label>
            <textarea
              {...register('description', { required: 'Description is required' })}
              rows={5}
              className="mt-2 block w-full rounded-lg border border-slate-200 px-4 py-2.5 text-slate-900"
              placeholder="Explain why you need support and what it will accomplish..."
            />
            {errors.description && <span className="text-xs text-red-500 mt-1 block">{errors.description.message}</span>}
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-primary-600 px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-primary-500"
          >
            Create Request
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateRequest;
