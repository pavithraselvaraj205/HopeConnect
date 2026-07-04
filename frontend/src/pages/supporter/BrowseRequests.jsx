import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { browseRequests, getCategories } from '../../services/request.service';
import { Search, AlertTriangle, ArrowRight } from 'lucide-react';

const BrowseRequests = () => {
  const [requests, setRequests] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [search, setSearch] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [urgency, setUrgency] = useState('');

  const fetchFiltersAndRequests = async () => {
    setLoading(true);
    try {
      const [catsRes, reqsRes] = await Promise.all([
        getCategories(),
        browseRequests({
          status: 'APPROVED',
          verificationStatus: 'VERIFIED',
          categoryId,
          urgency,
          search
        })
      ]);
      if (catsRes.success) setCategories(catsRes.data);
      if (reqsRes.success) setRequests(reqsRes.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFiltersAndRequests();
  }, [categoryId, urgency]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchFiltersAndRequests();
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-slate-200 pb-4 gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Browse Support Requests</h2>
          <p className="text-slate-500 text-sm mt-0.5">Explore active support requests and offer assistance directly.</p>
        </div>
      </div>

      <form onSubmit={handleSearchSubmit} className="bg-white rounded-2xl border border-slate-100 p-6 flex flex-col md:flex-row gap-4 items-end shadow-sm">
        <div className="flex-1 w-full">
          <label className="block text-xs font-semibold text-slate-500 uppercase">Search Keywords</label>
          <div className="mt-2 relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="block w-full rounded-lg border border-slate-200 pl-9 pr-4 py-2.5 text-sm text-slate-900"
              placeholder="Search title, description, location..."
            />
          </div>
        </div>

        <div className="w-full md:w-48">
          <label className="block text-xs font-semibold text-slate-500 uppercase">Category</label>
          <select
            value={categoryId}
            onChange={(e) => setCategoryId(e.target.value)}
            className="mt-2 block w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm text-slate-900"
          >
            <option value="">All Categories</option>
            {categories.map(cat => (
              <option key={cat.id} value={cat.id}>{cat.name}</option>
            ))}
          </select>
        </div>

        <div className="w-full md:w-48">
          <label className="block text-xs font-semibold text-slate-500 uppercase">Urgency</label>
          <select
            value={urgency}
            onChange={(e) => setUrgency(e.target.value)}
            className="mt-2 block w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm text-slate-900"
          >
            <option value="">All Urgencies</option>
            <option value="LOW">Low</option>
            <option value="MEDIUM">Medium</option>
            <option value="HIGH">High</option>
            <option value="CRITICAL">Critical</option>
          </select>
        </div>

        <button
          type="submit"
          className="rounded-lg bg-primary-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-primary-500 transition-colors w-full md:w-auto"
        >
          Apply Search
        </button>
      </form>

      {loading ? (
        <div className="text-center py-12">Loading requests...</div>
      ) : requests.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl border">
          <AlertTriangle className="h-10 w-10 text-slate-300 mx-auto" />
          <p className="text-slate-500 text-sm mt-3">No matching requests found. Try adjusting your filters.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {requests.map(req => (
            <div key={req.id} className="bg-white rounded-2xl border border-slate-100 p-6 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow">
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-primary-600 uppercase tracking-wider">{req.categoryName}</span>
                  <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-semibold border ${
                    req.urgencyLevel === 'CRITICAL' ? 'bg-red-50 text-red-800 border-red-200' :
                    req.urgencyLevel === 'HIGH' ? 'bg-amber-50 text-amber-800 border-amber-200' :
                    'bg-slate-50 text-slate-800 border-slate-200'
                  }`}>
                    {req.urgencyLevel} Urgency
                  </span>
                </div>
                <h3 className="mt-4 text-lg font-bold text-slate-900 leading-snug">{req.title}</h3>
                <p className="mt-2 text-sm text-slate-500 line-clamp-2">{req.description}</p>
                
                <div className="mt-4 flex flex-wrap gap-4 text-xs text-slate-400">
                  <span>Location: <span className="font-semibold text-slate-600">{req.location}</span></span>
                  {req.requiredAmount && <span>Target: <span className="font-semibold text-slate-600">${req.requiredAmount}</span></span>}
                  {req.requiredItem && <span>Requires: <span className="font-semibold text-slate-600">{req.requiredItem}</span></span>}
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                <span className="text-xs text-slate-400">Requested by: <span className="font-semibold text-slate-600">{req.beneficiaryName}</span></span>
                <Link
                  to={`/supporter/requests/${req.id}`}
                  className="text-sm font-semibold text-primary-600 hover:text-primary-500 inline-flex items-center space-x-1"
                >
                  <span>Help Now</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default BrowseRequests;
