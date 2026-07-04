import React, { useEffect, useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { getStories, createStory, deleteStory } from '../services/successStory.service';
import { browseRequests } from '../services/request.service';
import { Award, Trash, Plus, FileImage, Heart } from 'lucide-react';

const SuccessStoriesPage = () => {
  const { isAdmin } = useAuth();
  const [stories, setStories] = useState([]);
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);
  const [creating, setCreating] = useState(false);
  const [file, setFile] = useState(null);

  const fetchData = async () => {
    try {
      const response = await getStories();
      if (response.success) setStories(response.data);

      if (isAdmin) {
        const reqRes = await browseRequests({ status: 'FULFILLED' });
        if (reqRes.success) setRequests(reqRes.data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [isAdmin]);

  const handleDelete = async (id) => {
    if (window.confirm('Delete this success story?')) {
      try {
        const response = await deleteStory(id);
        if (response.success) {
          setStories(prev => prev.filter(s => s.id !== id));
        }
      } catch (err) {
        alert(err.message || 'Failed to delete success story');
      }
    }
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    const data = new FormData(e.target);
    const requestId = data.get('requestId');
    const title = data.get('title');
    const description = data.get('description');

    setCreating(true);
    try {
      const response = await createStory(requestId, title, description, file);
      if (response.success) {
        setStories(prev => [response.data, ...prev]);
        setShowAddForm(false);
        setFile(null);
      }
    } catch (err) {
      alert(err.message || 'Failed to create success story');
    } finally {
      setCreating(false);
    }
  };

  if (loading) {
    return <div className="text-center py-12">Loading success stories...</div>;
  }

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex items-center justify-between border-b border-slate-200 pb-4">
        <div className="flex items-center space-x-2">
          <Award className="h-6 w-6 text-primary-600" />
          <h2 className="text-xl font-bold text-slate-900">Success Stories</h2>
        </div>

        {isAdmin && !showAddForm && (
          <button
            onClick={() => setShowAddForm(true)}
            className="inline-flex items-center space-x-1 rounded-xl bg-primary-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-primary-500"
          >
            <Plus className="h-4 w-4" />
            <span>Add Story</span>
          </button>
        )}
      </div>

      {isAdmin && showAddForm && (
        <form onSubmit={handleCreate} className="bg-white rounded-2xl border border-slate-100 p-6 space-y-6 shadow-md">
          <h3 className="text-lg font-bold text-slate-900">Publish Success Story</h3>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700">Select Fulfilled Request</label>
              <select
                name="requestId"
                required
                className="mt-2 block w-full rounded-lg border border-slate-200 px-4 py-2.5 text-slate-900"
              >
                <option value="">-- Choose request --</option>
                {requests.map(req => (
                  <option key={req.id} value={req.id}>
                    {req.title} (by {req.beneficiaryName})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700">Story Title</label>
              <input
                name="title"
                required
                type="text"
                className="mt-2 block w-full rounded-lg border border-slate-200 px-4 py-2.5 text-slate-900"
                placeholder="e.g. New Laptop Empowers Jane to Excel"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700">Story Description</label>
              <textarea
                name="description"
                required
                rows={4}
                className="mt-2 block w-full rounded-lg border border-slate-200 px-4 py-2.5 text-slate-900"
                placeholder="Share how the contribution changed this beneficiary's life..."
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700">Upload Image</label>
              <div className="mt-2 flex items-center space-x-3">
                <label className="inline-flex items-center space-x-1.5 rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer shadow-sm">
                  <FileImage className="h-5 w-5 text-slate-400" />
                  <span>Choose Image</span>
                  <input
                    type="file"
                    className="hidden"
                    accept="image/*"
                    onChange={(e) => setFile(e.target.files[0])}
                  />
                </label>
                {file && <span className="text-xs text-slate-500 font-semibold">{file.name}</span>}
              </div>
            </div>
          </div>

          <div className="flex space-x-4">
            <button
              type="submit"
              disabled={creating}
              className="rounded-lg bg-primary-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-primary-500 disabled:bg-primary-300"
            >
              {creating ? 'Publishing...' : 'Publish Story'}
            </button>
            <button
              type="button"
              onClick={() => {
                setShowAddForm(false);
                setFile(null);
              }}
              className="rounded-lg border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {stories.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl border border-slate-100">
          <Award className="h-12 w-12 text-slate-300 mx-auto" />
          <p className="text-slate-500 text-sm mt-3">No success stories published yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {stories.map(story => (
            <div key={story.id} className="flex flex-col overflow-hidden rounded-2xl bg-white border border-slate-100 shadow-sm relative group">
              <div className="h-48 overflow-hidden bg-slate-100 flex items-center justify-center">
                {story.imageUrl ? (
                  <img
                    src={story.imageUrl.startsWith('/') ? `http://localhost:8080${story.imageUrl}` : story.imageUrl}
                    alt={story.title}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <Heart className="h-12 w-12 text-primary-200" />
                )}
              </div>
              <div className="flex-1 p-6 flex flex-col justify-between">
                <div>
                  <span className="text-xs font-semibold text-primary-600 uppercase tracking-wider">{story.categoryName}</span>
                  <h3 className="mt-2 text-lg font-bold text-slate-900 leading-snug">{story.title}</h3>
                  <p className="mt-3 text-slate-500 text-sm leading-relaxed line-clamp-4">{story.description}</p>
                </div>
                
                <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 text-xs text-slate-400">
                  <span>Beneficiary: {story.beneficiaryName}</span>
                  {isAdmin && (
                    <button
                      onClick={() => handleDelete(story.id)}
                      className="text-red-500 hover:text-red-600 font-semibold inline-flex items-center space-x-1"
                    >
                      <Trash className="h-4 w-4" />
                      <span>Delete</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SuccessStoriesPage;
