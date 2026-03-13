import React, { useState, useEffect } from 'react';
import { Search, Filter, MoreVertical, CheckCircle, Clock, XCircle, Truck, Package } from 'lucide-react';
import { collection, onSnapshot, query, orderBy, doc, updateDoc } from 'firebase/firestore';
import { db } from '../../firebase';

const STATUS_CONFIG = {
  'received': { label: 'Order Received', icon: Package, color: 'text-blue-600', bg: 'bg-blue-50' },
  'preparing': { label: 'Preparing Cake', icon: Clock, color: 'text-orange-600', bg: 'bg-orange-50' },
  'out_for_delivery': { label: 'Out for Delivery', icon: Truck, color: 'text-purple-600', bg: 'bg-purple-50' },
  'delivered': { label: 'Delivered', icon: CheckCircle, color: 'text-green-600', bg: 'bg-green-50' },
  'cancelled': { label: 'Cancelled', icon: XCircle, color: 'text-red-600', bg: 'bg-red-50' },
};

export const OrdersManagement = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [orders, setOrders] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const q = query(collection(db, 'orders'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const ordersData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setOrders(ordersData);
      setIsLoading(false);
    }, (error) => {
      console.error("Error fetching orders:", error);
      setIsLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const filteredOrders = orders.filter(order => 
    (order.id && order.id.toLowerCase().includes(searchTerm.toLowerCase())) || 
    (order.customerName && order.customerName.toLowerCase().includes(searchTerm.toLowerCase())) ||
    (order.customerPhone && order.customerPhone.includes(searchTerm))
  );

  const handleStatusChange = async (orderId: string, newStatus: string) => {
    try {
      await updateDoc(doc(db, 'orders', orderId), {
        status: newStatus,
        updatedAt: new Date().toISOString()
      });
    } catch (error) {
      console.error("Error updating order status:", error);
      alert("Failed to update order status.");
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-[#E5E5E5] shadow-sm overflow-hidden">
      <div className="p-6 border-b border-[#E5E5E5] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h3 className="text-xl font-bold">Orders Management</h3>
          <p className="text-sm text-[#666666]">Track and update customer orders</p>
        </div>
        <div className="flex gap-3 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#999999]" size={16} />
            <input 
              type="text" 
              placeholder="Search orders..." 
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
              <th className="px-6 py-4 font-medium">Order Details</th>
              <th className="px-6 py-4 font-medium">Customer</th>
              <th className="px-6 py-4 font-medium">Delivery</th>
              <th className="px-6 py-4 font-medium">Status</th>
              <th className="px-6 py-4 font-medium text-right">Total</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E5E5E5]">
            {isLoading ? (
              <tr>
                <td colSpan={5} className="px-6 py-12 text-center text-[#666666]">
                  Loading orders...
                </td>
              </tr>
            ) : filteredOrders.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-6 py-12 text-center text-[#666666]">
                  No orders found matching your search.
                </td>
              </tr>
            ) : (
              filteredOrders.map((order) => {
                const statusKey = order.status || 'received';
                const status = STATUS_CONFIG[statusKey as keyof typeof STATUS_CONFIG] || STATUS_CONFIG['received'];
                return (
                  <tr key={order.id} className="hover:bg-[#F7F7F9]/50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="font-bold text-sm text-[#1A1A1A]">#{order.id.slice(-6).toUpperCase()}</div>
                      <div className="text-xs text-[#666666] mt-1 truncate max-w-[200px]">
                        {order.items?.map((item: any) => `${item.name} (${item.quantity})`).join(', ') || 'No items'}
                      </div>
                      <div className="text-[10px] text-[#999999] mt-1">
                        Ordered: {order.createdAt ? new Date(order.createdAt).toLocaleString() : 'Unknown'}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm font-medium text-[#1A1A1A]">{order.customerName || 'Unknown'}</div>
                      <div className="text-xs text-[#666666]">{order.customerPhone || 'No phone'}</div>
                      <div className="text-[10px] text-[#999999] mt-1 max-w-[150px] truncate">{order.deliveryAddress || 'No address'}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm font-medium text-[#1A1A1A]">{order.deliveryDate || 'ASAP'}</div>
                      <div className="text-xs text-[#666666] mt-1">Payment: {order.paymentMethod || 'Cash'}</div>
                    </td>
                    <td className="px-6 py-4">
                      <select 
                        value={statusKey} 
                        onChange={(e) => handleStatusChange(order.id, e.target.value)}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold border-none outline-none cursor-pointer ${status.bg} ${status.color}`}
                      >
                        <option value="received">Order Received</option>
                        <option value="preparing">Preparing Cake</option>
                        <option value="out_for_delivery">Out for Delivery</option>
                        <option value="delivered">Delivered</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="font-bold text-[#1A1A1A]">{order.totalAmount?.toLocaleString() || 0} UZS</div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
