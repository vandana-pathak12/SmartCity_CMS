import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { User, Mail, Lock, Phone, ArrowRight } from 'lucide-react';

const SignupPage = () => {
    const [formData, setFormData] = useState({ name: '', email: '', password: '', phone: '' });
    const navigate = useNavigate();

   const handleSignup = async (e) => {
    e.preventDefault();
    try {
        await axios.post('http://localhost:5000/api/register', formData);
        alert("✅ Account Created Successfully!");
        navigate('/');
    } catch (err) {
        // अब यह असली एरर मैसेज दिखाएगा
        alert("❌ Error: " + (err.response?.data?.error || "Server Connection Failed"));
    }
};

    return (
        <div className="min-h-screen bg-[#0f111a] flex items-center justify-center p-6">
            <div className="max-w-md w-full bg-[#1a1c2d] rounded-[2.5rem] p-10 shadow-2xl border border-slate-800">
                <h2 className="text-3xl font-black text-white text-center mb-8 uppercase tracking-tighter">Create Account</h2>
                <form onSubmit={handleSignup} className="space-y-4">
                    <Input icon={<User size={18}/>} placeholder="Full Name" onChange={(e)=>setFormData({...formData, name: e.target.value})} />
                    <Input icon={<Mail size={18}/>} placeholder="Email" type="email" onChange={(e)=>setFormData({...formData, email: e.target.value})} />
                    <Input icon={<Phone size={18}/>} placeholder="Phone" onChange={(e)=>setFormData({...formData, phone: e.target.value})} />
                    <Input icon={<Lock size={18}/>} placeholder="Password" type="password" onChange={(e)=>setFormData({...formData, password: e.target.value})} />
                    
                    <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-black py-4 rounded-2xl flex items-center justify-center gap-2 mt-4 transition">
                        SIGN UP <ArrowRight size={18} />
                    </button>
                </form>
                <p className="text-center text-slate-500 mt-6 text-sm">
                    Already have an account? <Link to="/" className="text-indigo-400 font-bold">Login</Link>
                </p>
            </div>
        </div>
    );
};

const Input = ({ icon, ...props }) => (
    <div className="relative">
        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500">{icon}</div>
        <input {...props} className="w-full bg-[#0f111a] border border-slate-700 rounded-2xl py-4 pl-12 pr-4 outline-none focus:border-indigo-500 text-white transition-all" required />
    </div>
);

export default SignupPage;