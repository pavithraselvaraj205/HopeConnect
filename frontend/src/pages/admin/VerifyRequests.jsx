import React, { useEffect, useState } from 'react';
import { browseRequests, verifyRequest } from '../../services/request.service';
import { FileText, CheckCircle, XCircle, Download, ShieldCheck, AlertTriangle } from 'lucide-react';

const VerifyRequests = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchRequests = async () => {
    try {
      const response = await browseRequests({ status: 'PENDING' });
      if (response.success) setRequests(response.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  const handleModeration = async (requestId, verificationStatus, requestStatus) => {
    const action = requestStatus === 'APPROVED' ? 'Approve' : 'Reject';
    if (window.confirm(`${action} this support request?`)) {
      try {
        const response = await verifyRequest(requestId, verificationStatus, requestStatus);
        if (response.success) {
          setRequests(prev => prev.filter(r => r.id !== requestId));
        }
      } catch (err) {
        alert(err.message || 'Moderation failed');
      }
    }
  };

  if (loading) {
    return <div className="text-center py-12">Loading moderation queue...</div>;
  }

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex items-center space-x-2 border-b border-slate-200 pb-4">
        <ShieldCheck className="h-6 w-6 text-primary-600" />
        <h2 className="text-xl font-bold text-slate-900">Request Moderation Queue</h2>
      </div>

      {requests.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl border">
          <CheckCircle className="h-10 w-10 text-green-500 mx-auto" />
          <p className="text-slate-500 text-sm mt-3">Moderation queue is clean. No pending requests.</p>
        </div>
      ) : (
        <div className="space-y-6">
          {requests.map(req => (
            <div key={req.id} className="bg-white rounded-2xl border border-slate-100 p-6 space-y-4 shadow-sm">
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-xs font-semibold text-primary-600 uppercase tracking-wider">{req.categoryName}</span>
                  <h3 className="text-lg font-bold text-slate-900 mt-1">{req.title}</h3>
                  <p className="text-xs text-slate-400 mt-0.5">Submitted by: <span className="font-semibold">{req.beneficiaryName}</span> ({req.beneficiaryEmail})</p>
                </div>
                <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[10px] font-semibold border ${
                  req.urgencyLevel === 'CRITICAL' ? 'bg-red-50 text-red-800 border-red-200' : 'bg-slate-50 text-slate-800'
                }`}>
                  {req.urgencyLevel} Urgency
                </span>
              </div>

              <p className="text-sm text-slate-600 leading-relaxed bg-slate-50/50 p-4 rounded-xl border border-slate-100">{req.description}</p>

              <div className="grid grid-cols-2 gap-4 text-xs text-slate-500">
                {req.requiredAmount && <div>Target Amount: <span className="font-bold text-slate-700">${req.requiredAmount}</span></div>}
                {req.requiredItem && <div>Target Item: <span className="font-bold text-slate-700">{req.requiredItem}</span></div>}
                <div>Location: <span className="font-bold text-slate-700">{req.location}</span></div>
              </div>

              {req.documents && req.documents.length > 0 ? (
                <div className="space-y-2 border-t border-slate-100 pt-4">
                  <p className="text-xs font-semibold text-slate-500 uppercase">Attached Verification Documents:</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {req.documents.map(doc => (
                      <div key={doc.id} className="flex items-center justify-between bg-slate-50 p-2 rounded-lg border border-slate-100 text-xs">
                        <div className="flex items-center space-x-2">
                          <FileText className="h-4 w-4 text-slate-400" />
                          <span className="font-bold text-slate-900 uppercase">{doc.docType.replace('_', ' ')}</span>
                        </div>
                        <a
                          href={doc.fileUrl.startsWith('/') ? `http://localhost:8080${doc.fileUrl}` : doc.fileUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-primary-600 hover:text-primary-500 font-semibold inline-flex items-center space-x-0.5"
                        >
                          <Download className="h-3.5 w-3.5" />
                          <span>View</span>
                        </a>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="flex items-center space-x-1.5 text-xs text-amber-600 bg-amber-50 p-3 rounded-lg border border-amber-100">
                  <AlertTriangle className="h-4 w-4" />
                  <span>No verification documents uploaded. Reject/Moderate with caution.</span>
                </div>
              )}

              <div className="flex space-x-4 border-t border-slate-100 pt-4">
                <button
                  onClick={() => handleModeration(req.id, 'VERIFIED', 'APPROVED')}
                  className="rounded-lg bg-green-600 hover:bg-green-500 text-white px-4 py-2 text-xs font-semibold inline-flex items-center space-x-1"
                >
                  <CheckCircle className="h-4 w-4" />
                  <span>Approve & Verify</span>
                </button>
                <button
                  onClick={() => handleModeration(req.id, 'REJECTED', 'REJECTED')}
                  className="rounded-lg border border-red-200 hover:bg-red-50 text-red-600 px-4 py-2 text-xs font-semibold inline-flex items-center space-x-1"
                >
                  <XCircle className="h-4 w-4" />
                  <span>Reject Request</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default VerifyRequests;
