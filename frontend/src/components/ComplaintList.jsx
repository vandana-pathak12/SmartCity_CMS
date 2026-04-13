import React, { useEffect, useState } from 'react';
import { getComplaints } from '../api';
import { Clock, MapPin } from 'lucide-react';

const ComplaintList = () => {
    const [complaints, setComplaints] = useState([]);

    useEffect(() => {
        const fetch = async () => {
            const res = await getComplaints();
            setComplaints(res.data);
        };
        fetch();
    }, []);

    return (
        <div className="max-w-6xl mx-auto mt-20 px-4">
            <h2 className="text-2xl font-bold text-slate-800 mb-8 flex items-center gap-2">
               Recent Reports
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {complaints.map(c => (
                    <div key={c.id} className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden hover:shadow-xl transition-shadow group">
                        <div className="relative h-48 overflow-hidden">
                            <img 
                                src={`http://localhost:5000/uploads/${c.image_url}`} 
                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                alt="Report"
                            />
                            <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest text-blue-700 shadow-sm">
                                {c.status}
                            </div>
                        </div>
                        <div className="p-6">
                            <p className="text-slate-700 font-medium line-clamp-2 mb-4">{c.description}</p>
                            <div className="flex items-center justify-between text-slate-400 text-xs border-t pt-4 border-slate-50">
                                <span className="flex items-center gap-1"><Clock size={14}/> {new Date(c.created_at).toLocaleDateString()}</span>
                                <span className="flex items-center gap-1"><MapPin size={14}/> Mathura, India</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ComplaintList;