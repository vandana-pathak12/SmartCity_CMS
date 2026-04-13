import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { LayoutDashboard, Users, Map, CheckCircle, Clock, AlertCircle, BarChart } from 'lucide-react';

const AdminDashboard = () => {
    const [complaints, setComplaints] = useState([]);
    const [stats, setStats] = useState({ total: 0, pending: 0, resolved: 0 });

    useEffect(() => {
        fetchComplaints();
    }, []);

    const fetchComplaints = async () => {
        const res = await axios.get('http://localhost:5000/api/complaints/all');
        setComplaints(res.data);
        setStats({
            total: res.data.length,
            pending: res.data.filter(c => c.status === 'Pending').length,
            resolved: res.data.filter(c => c.status === 'Resolved').length
        });
    };

const handleResolve = async (id) => {
    try {
        await axios.put(`http://localhost:5000/api/complaints/resolve/${id}`);
        alert("✅ Issue Resolved!");
        fetchComplaints();
    } catch (err) {
        alert("Error resolving complaint");
    }
};
const handleResolve = async (id) => {
    try {
        // यह लाइन बैकएंड को सिग्नल भेजती है
        await axios.put(`http://localhost:5000/api/complaints/resolve/${id}`);
        alert("Issue Fixed!");
        fetchComplaints(); // लिस्ट को अपडेट करने के लिए
    } catch (err) {
        alert("Failed to resolve");
    }
};
    return (
        <div className="flex min-h-screen bg-[#1a1c2d] text-slate-300">
            {/* Sidebar */}
            <aside className="w-64 bg-[#1e1e2f] border-r border-slate-800 p-6 hidden lg:block">
                <h2 className="text-xl font-black text-white mb-10 tracking-tighter">ADMIN PANEL</h2>
                <nav className="space-y-4">
                    <div className="flex items-center gap-3 p-3 bg-indigo-600 rounded-xl text-white font-bold cursor-pointer">
                        <LayoutDashboard size={20}/> Dashboard
                    </div>
                    <div className="flex items-center gap-3 p-3 text-slate-500 hover:bg-slate-800 rounded-xl cursor-pointer">
                        <Users size={20}/> All Complaints
                    </div>
                    <div className="flex items-center gap-3 p-3 text-slate-500 hover:bg-slate-800 rounded-xl cursor-pointer">
                        <BarChart size={20}/> Analytics
                    </div>
                </nav>
            </aside>

            {/* Main */}
            <main className="flex-1 p-8">
                <header className="flex justify-between items-center mb-10">
                    <h1 className="text-3xl font-black text-white uppercase italic">City Overview</h1>
                    <div className="bg-slate-800 px-4 py-2 rounded-xl text-xs font-bold border border-slate-700">LIVE FEED • MATHURA</div>
                </header>

                {/* Stats */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
                    <StatCard label="Total Reports" value={stats.total} color="bg-indigo-600" />
                    <StatCard label="Pending AI Review" value={stats.pending} color="bg-orange-500" />
                    <StatCard label="Completed Tasks" value={stats.resolved} color="bg-emerald-500" />
                </div>

                {/* Complaints Table with AI Insight */}
                <div className="bg-[#24263b] rounded-[2.5rem] p-8 shadow-2xl border border-slate-800">
                    <h3 className="text-xl font-bold text-white mb-6">Recent Reports Queue</h3>
                    <table className="w-full text-left">
                        <thead>
                            <tr className="text-slate-500 text-xs uppercase tracking-widest border-b border-slate-700">
                                <th className="pb-4">Issue Image</th>
                                <th className="pb-4">Description</th>
                                <th className="pb-4">AI Category</th>
                                <th className="pb-4">Action</th>
                            </tr>
                        </thead>
                        <tbody className="text-sm">
                            {complaints.map(c => (
                                <tr key={c.id} className="border-b border-slate-800/50 hover:bg-slate-800/20 transition">
                                    <td className="py-4">
                                        <img src={`http://localhost:5000/uploads/${c.image_url}`} className="w-16 h-12 object-cover rounded-lg" />
                                    </td>
                                    <td className="py-4 font-medium text-white">{c.description}</td>
                                    <td className="py-4">
                                        <span className="px-3 py-1 bg-indigo-500/10 text-indigo-400 rounded-full text-[10px] font-black uppercase">Road Works (AI)</span>
                                    </td>
                                    <td className="py-4">
                                        <button onClick={() => handleResolve(c.id)} className="text-emerald-500 hover:underline font-bold text-xs uppercase">Resolve</button>
                                    </td>
                                    // AdminDashboard.jsx की टेबल के अंदर
<td className="py-4">
    <button 
        onClick={() => handleResolve(c.id)} 
        className="text-emerald-500 hover:text-emerald-400 font-bold text-xs uppercase"
    >
        Resolve
    </button>
</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </main>
        </div>
    );
};

const StatCard = ({ label, value, color }) => (
    <div className={`${color} p-8 rounded-[2rem] shadow-xl text-white`}>
        <p className="text-[10px] font-black uppercase opacity-60 tracking-widest">{label}</p>
        <p className="text-4xl font-black mt-2">{value}</p>
    </div>
);

export default AdminDashboard;