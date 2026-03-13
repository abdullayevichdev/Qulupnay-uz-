import React, { useState, useEffect, useRef } from 'react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  AreaChart, Area
} from 'recharts';
import { Download, Users, Eye, Clock, MousePointerClick } from 'lucide-react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { collection, onSnapshot, query, orderBy } from 'firebase/firestore';
import { db } from '../../firebase';

export const WebsiteAnalytics = () => {
  const [activities, setActivities] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);
  const [containerSize, setContainerSize] = useState({ width: 0, height: 0 });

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
      console.error("Error fetching activity for analytics:", error);
      setIsLoading(false);
    });

    const resizeObserver = new ResizeObserver(entries => {
      for (let entry of entries) {
        setContainerSize({
          width: entry.contentRect.width,
          height: entry.contentRect.height
        });
      }
    });

    if (containerRef.current) {
      resizeObserver.observe(containerRef.current);
    }

    return () => {
      unsubscribe();
      resizeObserver.disconnect();
    };
  }, []);

  // Calculate metrics
  const totalVisitors = new Set(activities.map(a => a.userId)).size;
  const totalPageViews = activities.reduce((sum, a) => sum + (a.pages?.length || 0), 0);
  
  // Calculate average session duration (simple approximation)
  let totalDurationMs = 0;
  let sessionsWithDuration = 0;
  activities.forEach(a => {
    if (a.loginTime && a.logoutTime) {
      const start = new Date(a.loginTime).getTime();
      const end = new Date(a.logoutTime).getTime();
      totalDurationMs += (end - start);
      sessionsWithDuration++;
    }
  });
  const avgSessionMs = sessionsWithDuration > 0 ? totalDurationMs / sessionsWithDuration : 0;
  const avgSessionMins = Math.floor(avgSessionMs / 60000);
  const avgSessionSecs = Math.floor((avgSessionMs % 60000) / 1000);
  const avgSessionFormatted = `${avgSessionMins}m ${avgSessionSecs}s`;

  // Calculate page views for table
  const pageViewsMap: Record<string, { views: number, uniqueUsers: Set<string> }> = {};
  activities.forEach(a => {
    if (a.pages) {
      a.pages.forEach((page: string) => {
        if (!pageViewsMap[page]) {
          pageViewsMap[page] = { views: 0, uniqueUsers: new Set() };
        }
        pageViewsMap[page].views++;
        if (a.userId) pageViewsMap[page].uniqueUsers.add(a.userId);
      });
    }
  });

  const topPages = Object.entries(pageViewsMap)
    .map(([path, data]) => ({
      path,
      views: data.views,
      unique: data.uniqueUsers.size,
      bounce: 'N/A' // Hard to calculate bounce rate accurately without more detailed tracking
    }))
    .sort((a, b) => b.views - a.views)
    .slice(0, 10);

  // Generate chart data (group by hour for today)
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  const hourlyData = Array.from({ length: 24 }, (_, i) => ({
    time: `${i.toString().padStart(2, '0')}:00`,
    visitors: 0,
    sessions: 0,
    hour: i
  }));

  activities.forEach(a => {
    if (a.loginTime) {
      const loginDate = new Date(a.loginTime);
      if (loginDate >= today) {
        const hour = loginDate.getHours();
        hourlyData[hour].sessions++;
        // Simplified visitor count per hour
        hourlyData[hour].visitors++; 
      }
    }
  });

  // Filter to show only up to current hour or a bit more
  const currentHour = new Date().getHours();
  const chartData = hourlyData.filter(d => d.hour <= currentHour + 1);

  const exportPDF = async () => {
    const input = document.getElementById('analytics-report');
    if (!input) return;
    
    try {
      const canvas = await html2canvas(input, { scale: 2 });
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const imgProps = pdf.getImageProperties(imgData);
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
      
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save('qulupnay-analytics-report.pdf');
    } catch (error) {
      console.error("Error generating PDF:", error);
      alert("Failed to generate PDF report.");
    }
  };

  if (isLoading) {
    return <div className="p-8 text-center text-[#666666]">Loading analytics data...</div>;
  }

  return (
    <div className="space-y-6" ref={containerRef}>
      <div className="flex justify-between items-center bg-white p-6 rounded-2xl border border-[#E5E5E5] shadow-sm">
        <div>
          <h3 className="text-xl font-bold">Website Analytics</h3>
          <p className="text-sm text-[#666666]">Detailed traffic and engagement metrics</p>
        </div>
        <button 
          onClick={exportPDF}
          className="flex items-center gap-2 px-4 py-2 bg-[#1A1A1A] text-white rounded-xl text-sm font-medium hover:bg-black transition-colors"
        >
          <Download size={18} />
          Export PDF Report
        </button>
      </div>

      <div id="analytics-report" className="space-y-6 bg-white p-6 sm:p-8 rounded-2xl border border-[#E5E5E5] shadow-sm">
        {/* Top Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { label: 'Total Visitors', value: totalVisitors.toLocaleString(), icon: Users, trend: 'Live' },
            { label: 'Page Views', value: totalPageViews.toLocaleString(), icon: Eye, trend: 'Live' },
            { label: 'Avg. Session', value: avgSessionFormatted, icon: Clock, trend: 'Live' },
            { label: 'Total Sessions', value: activities.length.toLocaleString(), icon: MousePointerClick, trend: 'Live' },
          ].map((stat, i) => (
            <div key={i} className="p-5 bg-[#F7F7F9] rounded-xl border border-[#E5E5E5]">
              <div className="flex justify-between items-start mb-3">
                <stat.icon size={20} className="text-[#666666]" />
                <span className="text-xs font-bold px-2 py-1 rounded-full bg-blue-100 text-blue-700">
                  {stat.trend}
                </span>
              </div>
              <div className="text-[#666666] text-xs font-bold uppercase tracking-widest mb-1">{stat.label}</div>
              <div className="text-2xl font-sans font-bold text-[#1A1A1A]">{stat.value}</div>
            </div>
          ))}
        </div>

        {/* Traffic Chart */}
        <div className="pt-6">
          <h4 className="text-lg font-bold mb-6">Traffic Trends (Today)</h4>
          <div className="h-[350px]">
            {containerSize.width > 0 && (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorVisitors" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#1A1A1A" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#1A1A1A" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorSessions" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#E63946" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#E63946" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F0F0F0" />
                  <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fill: '#666666', fontSize: 12 }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: '#666666', fontSize: 12 }} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '12px', border: '1px solid #E5E5E5', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                  />
                  <Area type="monotone" dataKey="visitors" stroke="#1A1A1A" strokeWidth={3} fillOpacity={1} fill="url(#colorVisitors)" />
                  <Area type="monotone" dataKey="sessions" stroke="#E63946" strokeWidth={3} fillOpacity={1} fill="url(#colorSessions)" />
                </AreaChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        {/* Top Pages Table */}
        <div className="pt-6">
          <h4 className="text-lg font-bold mb-4">Most Visited Pages</h4>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#F7F7F9] text-[#666666] text-xs font-bold uppercase tracking-widest border-b border-[#E5E5E5]">
                  <th className="px-4 py-3 font-medium">Page Path</th>
                  <th className="px-4 py-3 font-medium text-right">Page Views</th>
                  <th className="px-4 py-3 font-medium text-right">Unique Visitors</th>
                  <th className="px-4 py-3 font-medium text-right">Bounce Rate</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E5E5]">
                {topPages.map((page, i) => (
                  <tr key={i} className="hover:bg-[#F7F7F9]/50 transition-colors">
                    <td className="px-4 py-3 font-mono text-sm text-[#1A1A1A]">{page.path}</td>
                    <td className="px-4 py-3 text-sm text-[#666666] text-right">{page.views.toLocaleString()}</td>
                    <td className="px-4 py-3 text-sm text-[#666666] text-right">{page.unique.toLocaleString()}</td>
                    <td className="px-4 py-3 text-sm text-[#666666] text-right">{page.bounce}</td>
                  </tr>
                ))}
                {topPages.length === 0 && (
                  <tr>
                    <td colSpan={4} className="px-4 py-8 text-center text-[#666666]">
                      No page view data available yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
