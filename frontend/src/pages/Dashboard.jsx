import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { getMyRequests, deleteRequest, getAdminStats, browseRequests } from '../services/request.service';
import { getMyOffers } from '../services/offer.service';
import { getProfile } from '../services/profile.service';
import {
  Heart,
  FileText,
  CheckCircle,
  Clock,
  ShieldAlert,
  ArrowRight,
  Plus,
  Trash,
  ChevronRight,
  Award,
  Users
} from 'lucide-react';

const Dashboard = () => {
  const { isBeneficiary, isSupporter, isAdmin } = useAuth();
  const navigate = useNavigate();

  if (isBeneficiary) return <BeneficiaryDashboard />;
  if (isSupporter) return <SupporterDashboard />;
  if (isAdmin) return <AdminDashboard />;

  return (
    <div className="flex h-64 items-center justify-center bg-white rounded-2xl border">
      <p className="text-slate-500 font-semibold">Redirecting to login...</p>
    </div>
  );
};

/* 1. BENEFICIARY DASHBOARD */
const BeneficiaryDashboard = () => {
  const [requests, setRequests] = useState([]);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchBeneficiaryData = async () => {
    try {
      const [reqRes, profRes] = await Promise.all([getMyRequests(), getProfile()]);
      if (reqRes.success) setRequests(reqRes.data);
      if (profRes.success) setProfile(profRes.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBeneficiaryData();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this request?')) {
      try {
        const response = await deleteRequest(id);
        if (response.success) {
          setRequests(prev => prev.filter(r => r.id !== id));
        }
      } catch (err) {
        alert(err.message || 'Failed to delete request');
      }
    }
  };

  if (loading) {
    return <div className="text-center py-12"><div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-primary-600 border-t-transparent"></div></div>;
  }

  const activeCount = requests.filter(r => r.status === 'APPROVED' || r.status === 'PENDING').length;
  const fulfilledCount = requests.filter(r => r.status === 'FULFILLED').length;

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Verification Alert Banner */}
      {profile && !profile.verified && (
        <div className="flex items-center justify-between rounded-xl bg-amber-50 border border-amber-200 p-4">
          <div className="flex items-center space-x-3">
            <ShieldAlert className="h-5 w-5 text-amber-600" />
            <div>
              <p className="text-sm font-semibold text-amber-800">Profile Verification Pending</p>
              <p className="text-xs text-amber-600 mt-0.5">Please upload your Student ID, Fee Receipt, or Income Certificate under request documents so admins can verify your profile.</p>
            </div>
          </div>
        </div>
      )}

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center space-x-4">
          <div className="rounded-xl bg-primary-50 p-3 text-primary-600"><FileText className="h-6 w-6" /></div>
          <div>
            <p className="text-sm text-slate-500 font-semibold">Active Requests</p>
            <p className="text-2xl font-bold text-slate-900 mt-1">{activeCount}</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center space-x-4">
          <div className="rounded-xl bg-green-50 p-3 text-green-600"><CheckCircle className="h-6 w-6" /></div>
          <div>
            <p className="text-sm text-slate-500 font-semibold">Fulfilled Requests</p>
            <p className="text-2xl font-bold text-slate-900 mt-1">{fulfilledCount}</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center space-x-4">
          <div className="rounded-xl bg-blue-50 p-3 text-blue-600"><Heart className="h-6 w-6" /></div>
          <div>
            <p className="text-sm text-slate-500 font-semibold">Total Offers Received</p>
            <p className="text-2xl font-bold text-slate-900 mt-1">
              {requests.reduce((acc, curr) => acc + (curr.offers?.length || 0), 0)}
            </p>
          </div>
        </div>
      </div>

      {/* Header Area */}
      <div className="flex items-center justify-between border-b border-slate-200 pb-4">
        <h2 className="text-xl font-bold text-slate-900">My Support Requests</h2>
        <Link
          to="/requests/create"
          className="inline-flex items-center space-x-1 rounded-xl bg-primary-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-primary-500 transition-colors"
        >
          <Plus className="h-4 w-4" />
          <span>New Request</span>
        </Link>
      </div>

      {/* Request list */}
      {requests.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl border border-dashed border-slate-300">
          <FileText className="h-12 w-12 text-slate-300 mx-auto" />
          <h3 className="mt-4 text-lg font-bold text-slate-900">No support requests yet</h3>
          <p className="text-slate-500 text-sm mt-1 max-w-sm mx-auto">Create a request to seek financial, device, internship, or course sponsorship assistance.</p>
          <Link
            to="/requests/create"
            className="mt-6 inline-flex items-center space-x-1 rounded-xl bg-primary-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-primary-500"
          >
            <span>Get Started</span>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {requests.map(req => (
            <div key={req.id} className="bg-white rounded-2xl border border-slate-100 p-6 flex flex-col justify-between shadow-sm">
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-primary-600 uppercase tracking-wider">{req.categoryName}</span>
                  <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                    req.status === 'PENDING' ? 'bg-amber-50 text-amber-800 border border-amber-200' :
                    req.status === 'APPROVED' ? 'bg-green-50 text-green-800 border border-green-200' :
                    req.status === 'FULFILLED' ? 'bg-blue-50 text-blue-800 border border-blue-200' :
                    'bg-slate-50 text-slate-800 border border-slate-200'
                  }`}>
                    {req.status}
                  </span>
                </div>
                <h3 className="mt-4 text-lg font-bold text-slate-900 leading-snug">{req.title}</h3>
                <p className="mt-2 text-sm text-slate-500 line-clamp-2">{req.description}</p>
                
                <div className="mt-4 flex flex-wrap gap-4 text-xs text-slate-400">
                  <span>Urgency: <span className="font-semibold text-slate-600">{req.urgencyLevel}</span></span>
                  <span>Documents: <span className="font-semibold text-slate-600">{req.documents?.length || 0}</span></span>
                  <span>Offers: <span className="font-semibold text-slate-600">{req.offers?.length || 0}</span></span>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                <Link
                  to={`/requests/${req.id}`}
                  className="text-sm font-semibold text-primary-600 hover:text-primary-500 inline-flex items-center space-x-1"
                >
                  <span>View Details</span>
                  <ChevronRight className="h-4 w-4" />
                </Link>
                <button
                  onClick={() => handleDelete(req.id)}
                  className="rounded-lg p-2 text-slate-400 hover:bg-slate-50 hover:text-red-600 transition-colors"
                >
                  <Trash className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

/* 2. SUPPORTER DASHBOARD */
const SupporterDashboard = () => {
  const [offers, setOffers] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchSupporterData = async () => {
      try {
        const response = await getMyOffers();
        if (response.success) setOffers(response.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchSupporterData();
  }, []);

  if (loading) {
    return <div className="text-center py-12"><div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-primary-600 border-t-transparent"></div></div>;
  }

  const completedContributions = offers.filter(o => o.status === 'COMPLETED').length;
  const pendingContributions = offers.filter(o => o.status === 'PENDING' || o.status === 'ACCEPTED').length;

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center space-x-4">
          <div className="rounded-xl bg-primary-50 p-3 text-primary-600"><Heart className="h-6 w-6" /></div>
          <div>
            <p className="text-sm text-slate-500 font-semibold">Total Offers</p>
            <p className="text-2xl font-bold text-slate-900 mt-1">{offers.length}</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center space-x-4">
          <div className="rounded-xl bg-green-50 p-3 text-green-600"><CheckCircle className="h-6 w-6" /></div>
          <div>
            <p className="text-sm text-slate-500 font-semibold">Fulfilled Actions</p>
            <p className="text-2xl font-bold text-slate-900 mt-1">{completedContributions}</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center space-x-4">
          <div className="rounded-xl bg-amber-50 p-3 text-amber-600"><Clock className="h-6 w-6" /></div>
          <div>
            <p className="text-sm text-slate-500 font-semibold">Pending Actions</p>
            <p className="text-2xl font-bold text-slate-900 mt-1">{pendingContributions}</p>
          </div>
        </div>
      </div>

      {/* Banner */}
      <div className="rounded-2xl bg-gradient-to-r from-primary-600 to-blue-600 p-8 text-white shadow-md flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="max-w-xl text-center md:text-left">
          <h2 className="text-2xl font-bold">Search Community Support Requests</h2>
          <p className="text-primary-100 text-sm mt-2">Browse requests by category (e.g. laptop devices, books, financial help), locations, or urgency level, and make direct offers of help.</p>
        </div>
        <Link
          to="/supporter/browse"
          className="rounded-xl bg-white px-5 py-3 text-sm font-semibold text-primary-600 hover:bg-slate-50 transition-colors shadow-sm whitespace-nowrap"
        >
          Browse Requests
        </Link>
      </div>

      {/* Quick History Preview */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-slate-900">Recent Contributions</h3>
          <Link to="/supporter/history" className="text-sm font-semibold text-primary-600 hover:text-primary-500">View History</Link>
        </div>

        {offers.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-2xl border border-dashed border-slate-300">
            <Heart className="h-10 w-10 text-slate-300 mx-auto" />
            <p className="text-slate-500 text-sm mt-3">You haven't made any offers of support yet. Explore requests to help someone.</p>
          </div>
        ) : (
          <div className="overflow-hidden bg-white border border-slate-100 rounded-2xl shadow-sm">
            <ul className="divide-y divide-slate-100">
              {offers.slice(0, 5).map(off => (
                <li key={off.id} className="p-5 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-slate-900">Offered {off.amountOrItem} for: {off.requestTitle}</p>
                    <p className="text-xs text-slate-400 mt-1">Submitted on {new Date(off.createdAt).toLocaleDateString()}</p>
                  </div>
                  <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                    off.status === 'PENDING' ? 'bg-amber-50 text-amber-800' :
                    off.status === 'ACCEPTED' ? 'bg-green-50 text-green-800' :
                    off.status === 'COMPLETED' ? 'bg-blue-50 text-blue-800' :
                    'bg-red-50 text-red-800'
                  }`}>
                    {off.status}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

/* 3. ADMIN DASHBOARD */
const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [pendingRequests, setPendingRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAdminData = async () => {
      try {
        const [statsRes, reqsRes] = await Promise.all([
          getAdminStats(),
          browseRequests({ status: 'PENDING' })
        ]);
        if (statsRes.success) setStats(statsRes.data);
        if (reqsRes.success) setPendingRequests(reqsRes.data.slice(0, 5));
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchAdminData();
  }, []);

  if (loading) {
    return <div className="text-center py-12"><div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-primary-600 border-t-transparent"></div></div>;
  }

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Stats Grid */}
      {stats && (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-4">
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center space-x-4">
            <div className="rounded-xl bg-primary-50 p-3 text-primary-600"><Users className="h-6 w-6" /></div>
            <div>
              <p className="text-sm text-slate-500 font-semibold">Total Users</p>
              <p className="text-2xl font-bold text-slate-900 mt-1">{stats.totalUsers}</p>
            </div>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center space-x-4">
            <div className="rounded-xl bg-amber-50 p-3 text-amber-600"><Clock className="h-6 w-6" /></div>
            <div>
              <p className="text-sm text-slate-500 font-semibold">Pending Requests</p>
              <p className="text-2xl font-bold text-slate-900 mt-1">{stats.pendingRequests}</p>
            </div>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center space-x-4">
            <div className="rounded-xl bg-green-50 p-3 text-green-600"><CheckCircle className="h-6 w-6" /></div>
            <div>
              <p className="text-sm text-slate-500 font-semibold">Approved Requests</p>
              <p className="text-2xl font-bold text-slate-900 mt-1">{stats.approvedRequests}</p>
            </div>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center space-x-4">
            <div className="rounded-xl bg-blue-50 p-3 text-blue-600"><Award className="h-6 w-6" /></div>
            <div>
              <p className="text-sm text-slate-500 font-semibold">Total Contributions</p>
              <p className="text-2xl font-bold text-slate-900 mt-1">{stats.totalOffers}</p>
            </div>
          </div>
        </div>
      )}

      {/* Pending Requests Queue Preview */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-slate-900">Pending Requests Queue</h3>
          <Link to="/admin/requests" className="text-sm font-semibold text-primary-600 hover:text-primary-500">Manage Queue</Link>
        </div>

        {pendingRequests.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-2xl border border-dashed border-slate-300">
            <CheckCircle className="h-10 w-10 text-green-500 mx-auto" />
            <p className="text-slate-500 text-sm mt-3">All requests verified! The moderation queue is currently empty.</p>
          </div>
        ) : (
          <div className="overflow-hidden bg-white border border-slate-100 rounded-2xl shadow-sm">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 text-slate-500 text-xs font-semibold uppercase border-b border-slate-100">
                  <th className="p-4">Beneficiary</th>
                  <th className="p-4">Category</th>
                  <th className="p-4">Title</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {pendingRequests.map(req => (
                  <tr key={req.id}>
                    <td className="p-4 font-semibold text-slate-900">{req.beneficiaryName}</td>
                    <td className="p-4 text-slate-500">{req.categoryName}</td>
                    <td className="p-4 text-slate-700 truncate max-w-xs">{req.title}</td>
                    <td className="p-4 text-right">
                      <Link to={`/admin/requests`} className="text-primary-600 hover:text-primary-500 font-semibold">
                        Moderate
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
