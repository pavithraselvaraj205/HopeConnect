import React, { useEffect, useState } from 'react';
import { getAllUsers, verifyUser, setUserStatus } from '../../services/profile.service';
import { Users, ShieldCheck, ShieldAlert, Lock } from 'lucide-react';

const VerifyUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchUsers = async () => {
    try {
      const response = await getAllUsers();
      if (response.success) setUsers(response.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleVerify = async (userId, verified) => {
    try {
      const response = await verifyUser(userId, verified);
      if (response.success) {
        setUsers(prev =>
          prev.map(u => (u.userId === userId ? { ...u, verified } : u))
        );
      }
    } catch (err) {
      alert(err.message || 'Verification update failed');
    }
  };

  const handleStatus = async (userId, enabled) => {
    try {
      const response = await setUserStatus(userId, enabled);
      if (response.success) {
        fetchUsers();
      }
    } catch (err) {
      alert(err.message || 'Status update failed');
    }
  };

  if (loading) {
    return <div className="text-center py-12">Loading users list...</div>;
  }

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex items-center space-x-2 border-b border-slate-200 pb-4">
        <Users className="h-6 w-6 text-primary-600" />
        <h2 className="text-xl font-bold text-slate-900">User Moderation</h2>
      </div>

      <div className="overflow-hidden bg-white border border-slate-100 rounded-2xl shadow-sm">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 text-slate-500 text-xs font-semibold uppercase border-b border-slate-100">
              <th className="p-4">Name</th>
              <th className="p-4">Email</th>
              <th className="p-4">Role</th>
              <th className="p-4">Verification</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm">
            {users.map(u => (
              <tr key={u.userId}>
                <td className="p-4 font-semibold text-slate-900">{u.name}</td>
                <td className="p-4 text-slate-500">{u.email}</td>
                <td className="p-4 text-slate-500 font-medium">
                  {u.roles.map(r => r.replace('ROLE_', '')).join(', ')}
                </td>
                <td className="p-4">
                  <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium border ${
                    u.verified ? 'bg-green-50 text-green-800 border-green-200' : 'bg-amber-50 text-amber-800 border-amber-200'
                  }`}>
                    {u.verified ? 'Verified' : 'Pending'}
                  </span>
                </td>
                <td className="p-4 text-right space-x-2">
                  {!u.verified ? (
                    <button
                      onClick={() => handleVerify(u.userId, true)}
                      className="text-xs font-bold text-green-600 hover:text-green-500 bg-green-50 px-2.5 py-1.5 rounded-lg border border-green-200 inline-flex items-center space-x-1"
                    >
                      <ShieldCheck className="h-3.5 w-3.5" />
                      <span>Verify</span>
                    </button>
                  ) : (
                    <button
                      onClick={() => handleVerify(u.userId, false)}
                      className="text-xs font-bold text-amber-600 hover:text-amber-500 bg-amber-50 px-2.5 py-1.5 rounded-lg border border-amber-200 inline-flex items-center space-x-1"
                    >
                      <ShieldAlert className="h-3.5 w-3.5" />
                      <span>Unverify</span>
                    </button>
                  )}

                  {!u.roles.includes('ROLE_ADMIN') && (
                    <button
                      onClick={() => handleStatus(u.userId, false)}
                      className="text-xs font-bold text-red-600 hover:text-red-500 bg-red-50 px-2.5 py-1.5 rounded-lg border border-red-200 inline-flex items-center space-x-1"
                    >
                      <Lock className="h-3.5 w-3.5" />
                      <span>Suspend</span>
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default VerifyUsers;
