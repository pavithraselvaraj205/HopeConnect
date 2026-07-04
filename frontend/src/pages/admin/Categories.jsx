import React, { useEffect, useState } from 'react';
import { getCategories, createCategory, deleteCategory } from '../../services/request.service';
import { List, Plus, Trash, CheckCircle } from 'lucide-react';

const Categories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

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

  useEffect(() => {
    fetchCats();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    const data = new FormData(e.target);
    const name = data.get('name');
    const description = data.get('description');

    setCreating(true);
    setSuccessMsg('');
    try {
      const response = await createCategory({ name, description });
      if (response.success) {
        setCategories(prev => [...prev, response.data]);
        setSuccessMsg('Category added successfully!');
        e.target.reset();
      }
    } catch (err) {
      alert(err.message || 'Failed to add category');
    } finally {
      setCreating(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this category? All related requests will lose categorization.')) {
      try {
        const response = await deleteCategory(id);
        if (response.success) {
          setCategories(prev => prev.filter(c => c.id !== id));
        }
      } catch (err) {
        alert(err.message || 'Deletion failed');
      }
    }
  };

  if (loading) {
    return <div className="text-center py-12">Loading categories...</div>;
  }

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex items-center space-x-2 border-b border-slate-200 pb-4">
        <List className="h-6 w-6 text-primary-600" />
        <h2 className="text-xl font-bold text-slate-900">Manage Support Categories</h2>
      </div>

      {successMsg && (
        <div className="rounded-lg bg-green-50 p-4 text-sm font-semibold text-green-800 flex items-center space-x-2">
          <CheckCircle className="h-5 w-5" />
          <span>{successMsg}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        <div className="lg:col-span-2 space-y-4">
          <div className="overflow-hidden bg-white border border-slate-100 rounded-2xl shadow-sm">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 text-slate-500 text-xs font-semibold uppercase border-b border-slate-100">
                  <th className="p-4">Category Name</th>
                  <th className="p-4">Description</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {categories.map(cat => (
                  <tr key={cat.id}>
                    <td className="p-4 font-semibold text-slate-900">{cat.name}</td>
                    <td className="p-4 text-slate-500 max-w-xs truncate">{cat.description}</td>
                    <td className="p-4 text-right">
                      <button
                        onClick={() => handleDelete(cat.id)}
                        className="text-red-500 hover:text-red-600 font-semibold p-1.5 hover:bg-red-50 rounded-lg inline-flex items-center space-x-1"
                      >
                        <Trash className="h-4 w-4" />
                        <span>Delete</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm">
          <div className="flex items-center space-x-2 border-b border-slate-100 pb-3 mb-6">
            <Plus className="h-5 w-5 text-primary-600" />
            <h3 className="text-lg font-bold text-slate-900">Add New Category</h3>
          </div>

          <form onSubmit={handleCreate} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700">Category Name</label>
              <input
                name="name"
                required
                type="text"
                className="mt-2 block w-full rounded-lg border border-slate-200 px-4 py-2.5 text-sm text-slate-900"
                placeholder="e.g. Research Grants"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700">Description</label>
              <textarea
                name="description"
                required
                rows={3}
                className="mt-2 block w-full rounded-lg border border-slate-200 px-4 py-2.5 text-sm text-slate-900"
                placeholder="Describe what requests fall under this category..."
              />
            </div>

            <button
              type="submit"
              disabled={creating}
              className="w-full rounded-lg bg-primary-600 px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-primary-500"
            >
              {creating ? 'Adding...' : 'Add Category'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Categories;
