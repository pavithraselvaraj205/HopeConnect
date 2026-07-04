import React, { useEffect, useState } from 'react';
import { getMyOffers } from '../../services/offer.service';
import { Heart } from 'lucide-react';

const ContributionHistory = () => {
  const [offers, setOffers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOffers = async () => {
      try {
        const response = await getMyOffers();
        if (response.success) setOffers(response.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchOffers();
  }, []);

  if (loading) {
    return <div className="text-center py-12">Loading contribution history...</div>;
  }

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex items-center space-x-2 border-b border-slate-200 pb-4">
        <Heart className="h-6 w-6 text-primary-600" />
        <h2 className="text-xl font-bold text-slate-900">My Contribution History</h2>
      </div>

      {offers.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl border text-slate-500">
          <Heart className="h-12 w-12 text-slate-200 mx-auto mb-4" />
          <p>You haven't submitted any offers of support yet.</p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-100 divide-y divide-slate-100 shadow-sm">
          {offers.map(off => (
            <div key={off.id} className="p-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <span className="text-xs font-semibold text-primary-600 uppercase tracking-wider">{off.categoryName}</span>
                <h3 className="text-base font-bold text-slate-900 mt-1">Offered {off.amountOrItem}</h3>
                <p className="text-sm text-slate-500 mt-0.5">For Request: <span className="font-semibold">{off.requestTitle}</span></p>
                <p className="text-xs text-slate-400 mt-2">Submitted: {new Date(off.createdAt).toLocaleDateString()}</p>
              </div>

              <div className="flex items-center space-x-2">
                <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium border ${
                  off.status === 'PENDING' ? 'bg-amber-50 text-amber-800 border-amber-200' :
                  off.status === 'ACCEPTED' ? 'bg-green-50 text-green-800 border-green-200' :
                  off.status === 'COMPLETED' ? 'bg-blue-50 text-blue-800 border-blue-200' :
                  'bg-red-50 text-red-800 border-red-200'
                }`}>
                  {off.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ContributionHistory;
