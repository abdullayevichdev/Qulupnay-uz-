import React, { useState, useEffect } from 'react';
import { Search, Filter, Clock, MapPin, Globe } from 'lucide-react';
import { collection, onSnapshot, query, orderBy } from 'firebase/firestore';
import { db } from '../../firebase';

export const UserActivity = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activities, setActivities] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const q = query(collection(db, 'activity'), orderBy('loginTime', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const activityData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setActivities(activityData);
      setIsLoading(false);
    }, (error) => {
      console.error("Error fetching activity:", error);
      setIsLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const filteredActivity = activities.filter(act => 
    (act.name && act.name.toLowerCase().includes(searchTerm.toLowerCase())) || 
    (act.userId && act.userId.includes(searchTerm))
  );

  return (
    <div className="bg-white rounded-2xl border border-[#E5E5E5] shadow-sm overflow-hidden">
      <div className="p-6 border-b border-[#E5E5E5] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h3 className="text-xl font-bold">User Activity Tracking</h3>
          <p className="text-sm text-[#666666]">Monitor user sessions and page visits</p>
        </div>
        <div className="flex gap-3 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#999999]" size={16} />
            <input 
              type="text" 
              placeholder="Search by name or ID..." 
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
              <th className="px-6 py-4 font-medium">User</th>
              <th className="px-6 py-4 font-medium">Session Time</th>
              <th className="px-6 py-4 font-medium">Duration</th>
              <th className="px-6 py-4 font-medium">Pages Visited</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E5E5E5]">
            {isLoading ? (
              <tr>
                <td colSpan={4} className="px-6 py-12 text-center text-[#666666]">
                  Loading activity...
                </td>
              </tr>
            ) : filteredActivity.length === 0 ? (
              <tr>
                <td colSpan={4} className="px-6 py-12 text-center text-[#666666]">
                  No activity found matching your search.
                </td>
              </tr>
            ) : (
              filteredActivity.map((act) => (
                <tr key={act.id} className="hover:bg-[#F7F7F9]/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="font-bold text-sm text-[#1A1A1A]">{act.name}</div>
                    <div className="text-xs text-[#666666]">ID: {act.userId}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-sm text-[#1A1A1A]">
                      <div className="w-2 h-2 rounded-full bg-green-500" />
                      In: {new Date(act.loginTime).toLocaleTimeString()}
                    </div>
                    {act.logoutTime && (
                      <div className="flex items-center gap-2 text-sm text-[#666666] mt-1">
                        <div className="w-2 h-2 rounded-full bg-red-500" />
                        Out: {new Date(act.logoutTime).toLocaleTimeString()}
                      </div>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-sm font-medium text-[#1A1A1A] bg-[#F7F7F9] px-3 py-1.5 rounded-lg w-fit">
                      <Clock size={14} className="text-[#666666]" />
                      {act.duration}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-wrap gap-2">
                      {act.pages && act.pages.map((page: string, i: number) => (
                        <span key={i} className="text-[10px] font-mono bg-[#E5E5E5] text-[#1A1A1A] px-2 py-1 rounded-md">
                          {page}
                        </span>
                      ))}
                      {(!act.pages || act.pages.length === 0) && (
                        <span className="text-xs text-[#999999]">No pages recorded</span>
                      )}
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
