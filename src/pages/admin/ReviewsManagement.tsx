import React, { useState, useEffect } from 'react';
import { Search, Filter, Star, Trash2, CheckCircle } from 'lucide-react';
import { collection, onSnapshot, query, orderBy, doc, updateDoc, deleteDoc } from 'firebase/firestore';
import { db } from '../../firebase';

export const ReviewsManagement = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [reviews, setReviews] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const q = query(collection(db, 'reviews'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const reviewsData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setReviews(reviewsData);
      setIsLoading(false);
    }, (error) => {
      console.error("Error fetching reviews:", error);
      setIsLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const filteredReviews = reviews.filter(review => 
    (review.userName && review.userName.toLowerCase().includes(searchTerm.toLowerCase())) || 
    (review.productName && review.productName.toLowerCase().includes(searchTerm.toLowerCase())) ||
    (review.comment && review.comment.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const handleApprove = async (id: string) => {
    try {
      await updateDoc(doc(db, 'reviews', id), {
        status: 'approved',
        updatedAt: new Date().toISOString()
      });
    } catch (error) {
      console.error("Error approving review:", error);
      alert("Failed to approve review.");
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this review?')) {
      try {
        await deleteDoc(doc(db, 'reviews', id));
      } catch (error) {
        console.error("Error deleting review:", error);
        alert("Failed to delete review.");
      }
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-[#E5E5E5] shadow-sm overflow-hidden">
      <div className="p-6 border-b border-[#E5E5E5] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h3 className="text-xl font-bold">Reviews Management</h3>
          <p className="text-sm text-[#666666]">Moderate customer feedback</p>
        </div>
        <div className="flex gap-3 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#999999]" size={16} />
            <input 
              type="text" 
              placeholder="Search reviews..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-[#F7F7F9] rounded-xl text-sm border border-transparent focus:border-[#1A1A1A] focus:bg-white transition-all outline-none"
            />
          </div>
          <button className="p-2 bg-[#F7F7F9] rounded-xl text-[#666666] hover:text-[#1A1A1A] hover:bg-[#F0F0F0] transition-colors border border-transparent">
            <Filter size={20} />
          </button>
        </div>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-[#F7F7F9] text-[#666666] text-xs font-bold uppercase tracking-widest border-b border-[#E5E5E5]">
              <th className="px-6 py-4 font-medium">Customer & Product</th>
              <th className="px-6 py-4 font-medium">Rating</th>
              <th className="px-6 py-4 font-medium">Comment</th>
              <th className="px-6 py-4 font-medium">Status</th>
              <th className="px-6 py-4 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E5E5E5]">
            {isLoading ? (
              <tr>
                <td colSpan={5} className="px-6 py-12 text-center text-[#666666]">
                  Loading reviews...
                </td>
              </tr>
            ) : filteredReviews.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-6 py-12 text-center text-[#666666]">
                  No reviews found matching your search.
                </td>
              </tr>
            ) : (
              filteredReviews.map((review) => (
                <tr key={review.id} className="hover:bg-[#F7F7F9]/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="font-bold text-sm text-[#1A1A1A]">{review.userName || 'Anonymous'}</div>
                    <div className="text-xs text-[#666666] mt-1">Product: {review.productName || 'Unknown'}</div>
                    <div className="text-[10px] text-[#999999] mt-1">
                      {review.createdAt ? new Date(review.createdAt).toLocaleString() : 'Unknown'}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i} 
                          size={14} 
                          className={i < (review.rating || 0) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'} 
                        />
                      ))}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm text-[#1A1A1A] max-w-xs line-clamp-2">{review.comment}</p>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold ${
                      review.status === 'approved' ? 'bg-green-100 text-green-700' :
                      review.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {(review.status || 'pending').charAt(0).toUpperCase() + (review.status || 'pending').slice(1)}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      {review.status !== 'approved' && (
                        <button 
                          onClick={() => handleApprove(review.id)}
                          className="p-2 text-green-600 hover:bg-green-50 transition-colors rounded-lg" 
                          title="Approve"
                        >
                          <CheckCircle size={18} />
                        </button>
                      )}
                      <button 
                        onClick={() => handleDelete(review.id)}
                        className="p-2 text-red-600 hover:bg-red-50 transition-colors rounded-lg" 
                        title="Delete"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
