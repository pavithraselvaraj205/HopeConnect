import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getRequestDetail } from '../../services/request.service';
import { offerHelp } from '../../services/offer.service';
import { ArrowLeft, Gift, FileText, Download } from 'lucide-react';

const RequestDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [request, setRequest] = useState(null);
  const [loading, setLoading] = useState(true);
  const [offering, setOffering] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  const fetchDetails = async () => {
    try {
      const response = await getRequestDetail(id);
      if (response.success) setRequest(response.data);
    } catch (err) {
      alert(err.message || 'Failed to load details');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDetails();
  }, [id]);

  const handleOfferSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData(e.target);
    const amountOrItem = data.get('amountOrItem');
    const message = data.get('message');

    setOffering(true);
    setSuccessMsg('');
    try {
      const response = await offerHelp(id, { amountOrItem, message });
      if (response.success) {
        setSuccessMsg('Thank you! Your offer has been submitted to the beneficiary.');
        e.target.reset();
      }
    } catch (err) {
      alert(err.message || 'Failed to submit offer');
    } finally {
      setOffering(false);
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
          onClick={() => navigate('/supporter/browse')}
          className="inline-flex items-center space-x-1 text-sm font-semibold text-slate-500 hover:text-slate-900"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Request Feed</span>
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

          {request.documents && request.documents.length > 0 && (
            <div className="bg-white rounded-2xl border border-slate-100 p-6 space-y-4 shadow-sm">
              <div className="flex items-center space-x-2 border-b pb-3">
                <FileText className="h-5 w-5 text-primary-600" />
                <h3 className="text-lg font-bold text-slate-900">Verification Files (Approved)</h3>
              </div>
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
            </div>
          )}
        </div>

        <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm">
          <div className="flex items-center space-x-2 border-b border-slate-100 pb-3 mb-6">
            <Gift className="h-5 w-5 text-primary-600" />
            <h3 className="text-lg font-bold text-slate-900">Offer Support</h3>
          </div>

          {successMsg ? (
            <div className="rounded-xl bg-green-50 p-4 text-green-800 text-sm font-medium text-center space-y-3">
              <p>{successMsg}</p>
              <button
                onClick={() => setSuccessMsg('')}
                className="text-xs font-semibold text-primary-600 hover:underline"
              >
                Submit another offer
              </button>
            </div>
          ) : (
            <form onSubmit={handleOfferSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-slate-700">What are you offering?</label>
                <input
                  name="amountOrItem"
                  required
                  type="text"
                  className="mt-2 block w-full rounded-lg border border-slate-200 px-4 py-2.5 text-sm text-slate-900"
                  placeholder="e.g. $250 or Lenovo IdeaPad"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700">Message / Delivery Notes</label>
                <textarea
                  name="message"
                  rows={4}
                  className="mt-2 block w-full rounded-lg border border-slate-200 px-4 py-2.5 text-sm text-slate-900"
                  placeholder="Include any guidance on how you wish to transfer/coordinate..."
                />
              </div>

              <button
                type="submit"
                disabled={offering || request.status === 'FULFILLED'}
                className="w-full rounded-lg bg-primary-600 px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-primary-500 disabled:bg-slate-200 disabled:text-slate-400"
              >
                {offering ? 'Submitting Offer...' : 'Send Support Offer'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default RequestDetails;
