import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getRequestDetail, uploadDocument } from '../../services/request.service';
import { updateOfferStatus } from '../../services/offer.service';
import { ArrowLeft, Upload, FileText, Gift, Check, X, ShieldCheck, Download } from 'lucide-react';

const RequestDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [request, setRequest] = useState(null);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [docFile, setDocFile] = useState(null);

  const fetchRequestDetails = async () => {
    try {
      const response = await getRequestDetail(id);
      if (response.success) setRequest(response.data);
    } catch (err) {
      alert(err.message || 'Failed to load details');
    } final: {
      setLoading(false);
    }
  };

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        const response = await getRequestDetail(id);
        if (response.success) setRequest(response.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchDetails();
  }, [id]);

  const handleDocUpload = async (e) => {
    e.preventDefault();
    if (!docFile) return;

    const data = new FormData(e.target);
    const docType = data.get('docType');

    setUploading(true);
    try {
      const response = await uploadDocument(id, docType, docFile);
      if (response.success) {
        setRequest(response.data);
        setDocFile(null);
        alert('Document uploaded successfully!');
      }
    } catch (err) {
      alert(err.message || 'Upload failed');
    } finally {
      setUploading(false);
    }
  };

  const handleOfferStatus = async (offerId, status) => {
    if (window.confirm(`Are you sure you want to update this offer's status to ${status.toLowerCase()}?`)) {
      try {
        const response = await updateOfferStatus(offerId, status);
        if (response.success) {
          const detailRes = await getRequestDetail(id);
          if (detailRes.success) setRequest(detailRes.data);
        }
      } catch (err) {
        alert(err.message || 'Failed to update offer');
      }
    }
  };

  if (loading) {
    return <div className="text-center py-12">Loading request...</div>;
  }

  if (!request) {
    return <div className="text-center py-12">Request not found</div>;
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

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white rounded-2xl border border-slate-100 p-6 space-y-4 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-primary-600 uppercase tracking-wider">{request.categoryName}</span>
              <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium border ${
                request.status === 'PENDING' ? 'bg-amber-50 text-amber-800 border-amber-200' :
                request.status === 'APPROVED' ? 'bg-green-50 text-green-800 border-green-200' :
                request.status === 'FULFILLED' ? 'bg-blue-50 text-blue-800 border-blue-200' :
                'bg-slate-50 text-slate-800 border-slate-200'
              }`}>
                {request.status}
              </span>
            </div>
            
            <h2 className="text-2xl font-bold text-slate-900 leading-snug">{request.title}</h2>
            <p className="text-slate-600 text-sm whitespace-pre-line leading-relaxed">{request.description}</p>

            <div className="grid grid-cols-2 gap-4 border-t border-slate-100 pt-4 text-xs text-slate-500">
              <div>Urgency: <span className="font-semibold text-slate-700">{request.urgencyLevel}</span></div>
              <div>Location: <span className="font-semibold text-slate-700">{request.location}</span></div>
              {request.requiredAmount && <div>Required Amount: <span className="font-semibold text-slate-700">${request.requiredAmount}</span></div>}
              {request.requiredItem && <div>Required Item: <span className="font-semibold text-slate-700">{request.requiredItem}</span></div>}
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-100 p-6 space-y-6 shadow-sm">
            <div className="flex items-center space-x-2 border-b border-slate-100 pb-3">
              <Upload className="h-5 w-5 text-primary-600" />
              <h3 className="text-lg font-bold text-slate-900">Supporting Documents</h3>
            </div>

            {request.documents && request.documents.length > 0 && (
              <div className="space-y-3">
                {request.documents.map(doc => (
                  <div key={doc.id} className="flex items-center justify-between bg-slate-50 p-3 rounded-lg border border-slate-100 text-xs">
                    <div className="flex items-center space-x-2">
                      <FileText className="h-5 w-5 text-slate-400" />
                      <div>
                        <p className="font-bold text-slate-950 uppercase">{doc.docType.replace('_', ' ')}</p>
                        <p className="text-slate-400 mt-0.5 truncate max-w-xs">{doc.fileName}</p>
                      </div>
                    </div>
                    <a
                      href={doc.fileUrl.startsWith('/') ? `http://localhost:8080${doc.fileUrl}` : doc.fileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary-600 hover:text-primary-500 inline-flex items-center space-x-0.5 font-semibold"
                    >
                      <Download className="h-4 w-4" />
                      <span>Download</span>
                    </a>
                  </div>
                ))}
              </div>
            )}

            <form onSubmit={handleDocUpload} className="space-y-4 pt-2">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase">Document Type</label>
                  <select
                    name="docType"
                    required
                    className="mt-2 block w-full rounded-lg border border-slate-200 px-3 py-2 text-xs"
                  >
                    <option value="STUDENT_ID">Student ID Card</option>
                    <option value="FEE_RECEIPT">Fee Receipt / Invoice</option>
                    <option value="INCOME_CERTIFICATE">Income Certificate</option>
                    <option value="MEDICAL_DOCUMENT">Medical Report</option>
                    <option value="IDENTITY_PROOF">Identity Proof</option>
                    <option value="OTHER">Other supporting file</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase">Select PDF or Image</label>
                  <div className="mt-2 flex items-center space-x-2">
                    <label className="inline-flex items-center space-x-1 border rounded-lg px-3 py-2 text-xs font-semibold hover:bg-slate-50 cursor-pointer">
                      <span>Choose File</span>
                      <input
                        type="file"
                        required
                        className="hidden"
                        accept="application/pdf, image/*"
                        onChange={(e) => setDocFile(e.target.files[0])}
                      />
                    </label>
                    {docFile && <span className="text-[10px] text-slate-500 truncate max-w-[120px]">{docFile.name}</span>}
                  </div>
                </div>
              </div>
              <button
                type="submit"
                disabled={uploading}
                className="w-full rounded-lg bg-primary-600 px-3 py-2 text-xs font-semibold text-white hover:bg-primary-500"
              >
                {uploading ? 'Uploading...' : 'Upload Document'}
              </button>
            </form>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-100 p-6 space-y-6 shadow-sm">
          <div className="flex items-center space-x-2 border-b border-slate-100 pb-3">
            <Gift className="h-5 w-5 text-primary-600" />
            <h3 className="text-lg font-bold text-slate-900">Support Offers</h3>
          </div>

          {request.offers && request.offers.length > 0 ? (
            <div className="space-y-4">
              {request.offers.map(off => (
                <div key={off.id} className="border border-slate-100 rounded-xl p-4 space-y-3 bg-slate-50/50">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-sm font-semibold text-slate-900">{off.supporterName}</p>
                      <p className="text-[10px] text-slate-400 mt-0.5">Offered: <span className="font-bold text-slate-700">{off.amountOrItem}</span></p>
                    </div>
                    <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-medium border ${
                      off.status === 'PENDING' ? 'bg-amber-50 text-amber-800 border-amber-100' :
                      off.status === 'ACCEPTED' ? 'bg-green-50 text-green-800 border-green-100' :
                      off.status === 'COMPLETED' ? 'bg-blue-50 text-blue-800 border-blue-100' :
                      'bg-red-50 text-red-800 border-red-100'
                    }`}>
                      {off.status}
                    </span>
                  </div>

                  {off.message && <p className="text-xs text-slate-500 italic bg-white p-2.5 rounded border border-slate-100">{off.message}</p>}

                  {off.status === 'PENDING' && (
                    <div className="flex space-x-2 pt-2">
                      <button
                        onClick={() => handleOfferStatus(off.id, 'ACCEPTED')}
                        className="flex-1 bg-green-600 hover:bg-green-500 text-white rounded-lg py-1.5 text-xs font-semibold flex items-center justify-center space-x-1"
                      >
                        <Check className="h-3 w-3" />
                        <span>Accept</span>
                      </button>
                      <button
                        onClick={() => handleOfferStatus(off.id, 'REJECTED')}
                        className="flex-1 border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-lg py-1.5 text-xs font-semibold flex items-center justify-center space-x-1"
                      >
                        <X className="h-3 w-3" />
                        <span>Decline</span>
                      </button>
                    </div>
                  )}

                  {off.status === 'ACCEPTED' && (
                    <button
                      onClick={() => handleOfferStatus(off.id, 'COMPLETED')}
                      className="w-full bg-blue-600 hover:bg-blue-500 text-white rounded-lg py-2 text-xs font-semibold flex items-center justify-center space-x-1"
                    >
                      <ShieldCheck className="h-4 w-4" />
                      <span>Mark Completed (Received)</span>
                    </button>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <p className="text-xs text-slate-500 text-center py-6">No supporter has offered help for this request yet. We will notify you once help arrives.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default RequestDetails;
