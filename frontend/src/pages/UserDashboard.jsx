import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom'; // Add this
import { submitComplaint, getComplaints } from '../api';
import { LayoutDashboard, FileText, User, Bell, Camera, MapPin, CheckCircle, Clock, Send, LogOut, Settings } from 'lucide-react';

const UserDashboard = () => {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('dashboard');
    const [user, setUser] = useState({ name: 'Guest', email: '', role: '', phone: '', id: '' });
    
    // FETCH USER FROM STORAGE ON LOAD
    useEffect(() => {
        const savedUser = JSON.parse(localStorage.getItem('user'));
        if (!savedUser) {
            navigate('/'); // If not logged in, send back to login page
        } else {
            setUser(savedUser);
        }
        fetchData();
    }, []);

    const handleLogout = () => {
        localStorage.removeItem('user');
        navigate('/');
    };

    // --- (Keep your existing fetchData and handleSubmit functions here) ---
    const [description, setDescription] = useState('');
    const [image, setImage] = useState(null);
    const [loading, setLoading] = useState(false);
    const [complaints, setComplaints] = useState([]);
    const [stats, setStats] = useState({ total: 0, pending: 0, resolved: 0 });

    const fetchData = async () => {
        try {
            const res = await getComplaints();
            setComplaints(res.data);
            setStats({
                total: res.data.length,
                pending: res.data.filter(c => c.status === 'Pending').length,
                resolved: res.data.filter(c => c.status === 'Resolved').length
            });
        } catch (err) { console.log(err); }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        const savedUser = JSON.parse(localStorage.getItem('user')) || {};
        const formData = new FormData();
        formData.append('description', description);
        formData.append('image', image);
        formData.append('user_id', savedUser.id || 1);
        try {
            await submitComplaint(formData);
            alert("Complaint Logged!");
            setDescription(''); setImage(null);
            fetchData();
            setActiveTab('my-complaints');
        } catch (error) { alert("Server Error"); }
        finally { setLoading(false); }
    };

    return (
        <div className="flex min-h-screen bg-[#1a1c2d] text-slate-300 font-sans">
            <aside className="w-72 bg-[#1e1e2f] border-r border-slate-800 p-8 hidden lg:flex flex-col sticky top-0 h-screen">
                <div className="flex items-center gap-3 mb-12">
                    <div className="w-10 h-10 bg-indigo-600 rounded-2xl flex items-center justify-center text-white font-black shadow-lg shadow-indigo-500/20">S</div>
                    <span className="text-xl font-black text-white tracking-tighter uppercase">Smart City</span>
                </div>
                <nav className="space-y-3 flex-1">
                    <SidebarLink icon={<LayoutDashboard size={20}/>} label="Dashboard" active={activeTab === 'dashboard'} onClick={() => setActiveTab('dashboard')} />
                    <SidebarLink icon={<FileText size={20}/>} label="My Complaints" active={activeTab === 'my-complaints'} onClick={() => setActiveTab('my-complaints')} />
                    <SidebarLink icon={<User size={20}/>} label="Profile" active={activeTab === 'profile'} onClick={() => setActiveTab('profile')} />
                </nav>
                <div className="pt-6 border-t border-slate-800 space-y-2">
                   <SidebarLink icon={<Settings size={20}/>} label="Settings" />
                   <SidebarLink icon={<LogOut size={20}/>} label="Logout" onClick={handleLogout} />
                </div>
            </aside>

            <main className="flex-1 overflow-y-auto">
                <header className="flex justify-between items-center p-8 bg-[#1a1c2d]/90 backdrop-blur-md sticky top-0 z-50">
                    <h2 className="text-2xl font-bold text-white capitalize">{activeTab.replace('-', ' ')}</h2>
                    <div className="flex items-center gap-5">
                        <div className="p-3 bg-slate-800/50 rounded-2xl relative"><Bell size={20}/><span className="absolute top-3 right-3 w-2 h-2 bg-indigo-500 rounded-full"></span></div>
                        <div className="flex items-center gap-3 bg-slate-800/30 p-1.5 pr-4 rounded-2xl border border-slate-700/50">
                            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" className="w-10 h-10 rounded-xl bg-indigo-500/20" alt="pfp" />
                            <span className="text-sm font-bold text-white">{user.name}</span> {/* DYNAMIC NAME */}
                        </div>
                    </div>
                </header>

                <div className="px-8 pb-12">
                    {activeTab === 'dashboard' && (
                        <div className="space-y-10 animate-in fade-in duration-500">
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                                <StatCard title="Total Reported" count={stats.total} color="bg-gradient-to-br from-indigo-600 to-violet-700" />
                                <StatCard title="Pending Review" count={stats.pending} color="bg-gradient-to-br from-orange-500 to-amber-600" />
                                <StatCard title="Successfully Resolved" count={stats.resolved} color="bg-gradient-to-br from-emerald-500 to-teal-600" />
                            </div>
                            {/* --- Rest of your Dashboard UI code remains same --- */}
                            <div className="grid grid-cols-1 xl:grid-cols-5 gap-10">
                                <div className="xl:col-span-3 bg-[#24263b] rounded-[2.5rem] p-8 shadow-2xl border border-slate-800/50">
                                    <h3 className="text-lg font-bold text-white mb-6">File a New Complaint</h3>
                                    <form onSubmit={handleSubmit} className="space-y-6">
                                        <textarea className="w-full bg-[#1a1c2d] border border-slate-700 rounded-2xl p-5 outline-none focus:ring-2 focus:ring-indigo-500 transition-all text-sm min-h-[150px]" placeholder="Explain the issue..." value={description} onChange={(e) => setDescription(e.target.value)} required />
                                        <div className="grid grid-cols-2 gap-4">
                                            <label className="h-32 bg-[#1a1c2d] rounded-2xl border border-slate-700 border-dashed flex flex-col items-center justify-center gap-2 cursor-pointer group">
                                                <input type="file" className="hidden" onChange={(e) => setImage(e.target.files[0])} />
                                                <Camera className={image ? "text-indigo-400" : "text-slate-500 group-hover:text-indigo-400"} />
                                                <span className="text-[10px] font-bold uppercase">{image ? "Attached" : "Photo"}</span>
                                            </label>
                                            <div className="h-32 bg-[#1a1c2d] rounded-2xl border border-slate-700 overflow-hidden relative">
                                                <img src="https://static-maps.yandex.ru/1.x/?lang=en_US&ll=77.6737,27.4924&z=12&l=map&size=300,150" className="w-full h-full object-cover opacity-20" alt="map" />
                                                <MapPin className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-indigo-500" />
                                            </div>
                                        </div>
                                        <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-black py-5 rounded-2xl shadow-xl shadow-indigo-500/20 flex items-center justify-center gap-3 transition transform active:scale-95">
                                            {loading ? "Registering..." : <><Send size={18}/> Submit Request</>}
                                        </button>
                                    </form>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'my-complaints' && (
                        <div className="bg-[#24263b] rounded-[2.5rem] p-10 shadow-2xl border border-slate-800/50">
                            <div className="flex justify-between items-center mb-8">
                                <h3 className="text-xl font-bold text-white">Complaint History</h3>
                                <button onClick={fetchData} className="text-xs font-bold text-indigo-400 uppercase tracking-widest">Refresh</button>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {complaints.map(c => <ComplaintCard key={c.id} c={c} />)}
                            </div>
                        </div>
                    )}

                    {activeTab === 'profile' && (
                        <div className="max-w-2xl mx-auto bg-[#24263b] rounded-[2.5rem] p-12 text-center shadow-2xl border border-slate-800">
                            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" className="w-32 h-32 rounded-[2rem] bg-indigo-600/20 p-2 border-2 border-indigo-500 mx-auto" alt="user" />
                            <h3 className="text-2xl font-black text-white mt-6">{user.name}</h3> {/* DYNAMIC NAME */}
                            <p className="text-slate-500 mt-1">{user.role} • ID: {user.id}</p> {/* DYNAMIC ROLE/ID */}
                            <div className="grid grid-cols-2 gap-4 mt-10">
                                <div className="bg-[#1a1c2d] p-6 rounded-3xl text-left border border-slate-800">
                                    <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Email</p>
                                    <p className="text-white font-bold mt-1">{user.email}</p> {/* DYNAMIC EMAIL */}
                                </div>
                                <div className="bg-[#1a1c2d] p-6 rounded-3xl text-left border border-slate-800">
                                    <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Phone</p>
                                    <p className="text-white font-bold mt-1">{user.phone}</p> {/* DYNAMIC PHONE */}
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
};

// ... SidebarLink, StatCard, etc. helper components remain same as before ...
const SidebarLink = ({ icon, label, active, onClick }) => (
    <button onClick={onClick} className={`w-full flex items-center gap-4 p-4 rounded-2xl transition-all duration-300 ${active ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-600/30 font-bold' : 'text-slate-500 hover:bg-slate-800 hover:text-white'}`}>
        {icon} <span>{label}</span>
    </button>
);
const StatCard = ({ title, count, color }) => (
    <div className={`${color} p-8 rounded-[2.5rem] shadow-2xl relative overflow-hidden group`}>
        <div className="relative z-10">
            <h4 className="text-[10px] font-black text-white/60 uppercase tracking-widest">{title}</h4>
            <p className="text-5xl font-black text-white mt-1">{count}</p>
        </div>
        <div className="absolute -right-6 -bottom-6 w-32 h-32 bg-white/10 rounded-full blur-3xl group-hover:scale-150 transition-all duration-1000"></div>
    </div>
);
const ComplaintCard = ({ c }) => (
    <div className="bg-[#1a1c2d] p-6 rounded-3xl border border-slate-800 flex flex-col gap-4 group hover:border-indigo-500/40 transition">
        <div className="h-40 rounded-2xl overflow-hidden bg-slate-900 border border-slate-800">
            {c.image_url && <img src={`http://localhost:5000/uploads/${c.image_url}`} className="w-full h-full object-cover group-hover:scale-110 transition duration-700" alt="issue" />}
        </div>
        <div>
            <div className="flex justify-between items-start mb-2 text-xs">
               <span className="text-indigo-500 font-bold uppercase tracking-widest">ID: {c.id}</span>
               <span className={`px-3 py-1 rounded-lg text-[9px] font-black uppercase ${c.status === 'Resolved' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-orange-500/10 text-orange-500'}`}>{c.status}</span>
            </div>
            <p className="text-white font-bold text-sm leading-relaxed">{c.description}</p>
        </div>
    </div>
);

export default UserDashboard;