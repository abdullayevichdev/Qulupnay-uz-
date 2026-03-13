import React, { useState, useEffect } from 'react';
import { Search, Filter, MoreVertical, User, ChevronDown, ChevronUp, ShoppingBag, Heart } from 'lucide-react';
import { collection, onSnapshot, query, orderBy, doc, getDoc } from 'firebase/firestore';
import { db } from '../../firebase';

export const UsersManagement = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [users, setUsers] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [expandedUserId, setExpandedUserId] = useState<string | null>(null);
  const [userDataCache, setUserDataCache] = useState<Record<string, { cart: any[], wishlist: any[] }>>({});
  const [isLoadingUserData, setIsLoadingUserData] = useState(false);

  useEffect(() => {
    const q = query(collection(db, 'users'), orderBy('registeredAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const usersData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setUsers(usersData);
      setIsLoading(false);
    }, (error) => {
      console.error("Error fetching users:", error);
      setIsLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const filteredUsers = users.filter(user => 
    `${user.firstName} ${user.lastName}`.toLowerCase().includes(searchTerm.toLowerCase()) || 
    (user.phone && user.phone.includes(searchTerm)) ||
    (user.email && user.email.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const toggleUserExpand = async (userId: string) => {
    if (expandedUserId === userId) {
      setExpandedUserId(null);
      return;
    }

    setExpandedUserId(userId);

    if (!userDataCache[userId]) {
      setIsLoadingUserData(true);
      try {
        const cartDoc = await getDoc(doc(db, 'users', userId, 'data', 'cart'));
        const wishlistDoc = await getDoc(doc(db, 'users', userId, 'data', 'wishlist'));
        
        setUserDataCache(prev => ({
          ...prev,
          [userId]: {
            cart: cartDoc.exists() ? cartDoc.data().items || [] : [],
            wishlist: wishlistDoc.exists() ? wishlistDoc.data().items || [] : []
          }
        }));
      } catch (error) {
        console.error("Error fetching user data:", error);
      } finally {
        setIsLoadingUserData(false);
      }
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-[#E5E5E5] shadow-sm overflow-hidden">
      <div className="p-6 border-b border-[#E5E5E5] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h3 className="text-xl font-bold">Registered Users</h3>
          <p className="text-sm text-[#666666]">Manage all registered customers</p>
        </div>
        <div className="flex gap-3 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#999999]" size={16} />
            <input 
              type="text" 
              placeholder="Search users..." 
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
              <th className="px-6 py-4 font-medium">Contact</th>
              <th className="px-6 py-4 font-medium">Birth Date</th>
              <th className="px-6 py-4 font-medium">Registered At</th>
              <th className="px-6 py-4 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E5E5E5]">
            {isLoading ? (
              <tr>
                <td colSpan={5} className="px-6 py-12 text-center text-[#666666]">
                  Loading users...
                </td>
              </tr>
            ) : filteredUsers.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-6 py-12 text-center text-[#666666]">
                  No users found matching your search.
                </td>
              </tr>
            ) : (
              filteredUsers.map((user) => (
                <React.Fragment key={user.id}>
                  <tr className={`hover:bg-[#F7F7F9]/50 transition-colors cursor-pointer ${expandedUserId === user.id ? 'bg-[#F7F7F9]/50' : ''}`} onClick={() => toggleUserExpand(user.id)}>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-[#E5E5E5] flex items-center justify-center text-[#666666] overflow-hidden shrink-0">
                          {user.photoURL ? (
                            <img src={user.photoURL} alt={user.firstName} className="w-full h-full object-cover" />
                          ) : (
                            <User size={20} />
                          )}
                        </div>
                        <div>
                          <div className="font-bold text-sm text-[#1A1A1A]">{user.firstName} {user.lastName}</div>
                          <div className="text-xs text-[#666666]">Role: {user.role || 'user'}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm font-medium text-[#1A1A1A]">{user.phone}</div>
                      <div className="text-xs text-[#666666]">{user.email || 'No email'}</div>
                    </td>
                    <td className="px-6 py-4 text-sm text-[#666666]">{user.birthDate}</td>
                    <td className="px-6 py-4 text-sm text-[#666666]">
                      {user.registeredAt ? new Date(user.registeredAt).toLocaleString() : 'Unknown'}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button className="p-2 text-[#999999] hover:text-[#1A1A1A] transition-colors rounded-lg hover:bg-[#E5E5E5]">
                        {expandedUserId === user.id ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                      </button>
                    </td>
                  </tr>
                  {expandedUserId === user.id && (
                    <tr className="bg-[#F7F7F9]/30">
                      <td colSpan={5} className="px-6 py-6 border-b border-[#E5E5E5]">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          {/* Cart Data */}
                          <div className="bg-white p-4 rounded-xl border border-[#E5E5E5] shadow-sm">
                            <h4 className="font-bold text-sm mb-3 flex items-center gap-2">
                              <ShoppingBag size={16} className="text-[#666666]" />
                              Current Cart Items
                            </h4>
                            {isLoadingUserData ? (
                              <p className="text-xs text-[#666666]">Loading cart data...</p>
                            ) : userDataCache[user.id]?.cart.length > 0 ? (
                              <ul className="space-y-2">
                                {userDataCache[user.id].cart.map((item: any, idx: number) => (
                                  <li key={idx} className="flex justify-between items-center text-xs border-b border-[#F0F0F0] pb-2 last:border-0 last:pb-0">
                                    <span className="font-medium text-[#1A1A1A] truncate max-w-[150px]">{item.name}</span>
                                    <span className="text-[#666666]">x{item.quantity} - {(item.price * item.quantity).toLocaleString()} UZS</span>
                                  </li>
                                ))}
                              </ul>
                            ) : (
                              <p className="text-xs text-[#999999] italic">Cart is empty</p>
                            )}
                          </div>

                          {/* Wishlist Data */}
                          <div className="bg-white p-4 rounded-xl border border-[#E5E5E5] shadow-sm">
                            <h4 className="font-bold text-sm mb-3 flex items-center gap-2">
                              <Heart size={16} className="text-[#666666]" />
                              Wishlist Items
                            </h4>
                            {isLoadingUserData ? (
                              <p className="text-xs text-[#666666]">Loading wishlist data...</p>
                            ) : userDataCache[user.id]?.wishlist.length > 0 ? (
                              <ul className="space-y-2 flex flex-wrap gap-2">
                                {userDataCache[user.id].wishlist.map((itemId: string, idx: number) => (
                                  <li key={idx} className="text-xs bg-[#F7F7F9] px-2 py-1 rounded-md border border-[#E5E5E5] text-[#666666]">
                                    Product ID: {itemId}
                                  </li>
                                ))}
                              </ul>
                            ) : (
                              <p className="text-xs text-[#999999] italic">Wishlist is empty</p>
                            )}
                          </div>
                        </div>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
