import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom'; // Added Link for Navigation
import { Mail, Lock, ArrowRight } from 'lucide-react';
import axios from 'axios';

const LoginPage = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    // --- UPDATED handleLogin with Backend Connection ---
    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            // This calls your Node.js backend
            const response = await axios.post('http://localhost:5000/api/login', { 
                email, 
                password 
            });
            
            // Save the REAL user data from MySQL to the browser memory
            localStorage.setItem('user', JSON.stringify(response.data.user)); 
            
            // Success! Go to Dashboard
            navigate('/dashboard');
        } catch (err) {
            // If the backend says no, show this alert
            alert("❌ Invalid Email or Password! Please Sign Up first.");
        }
    };

    return (
        <div className="min-h-screen bg-[#0f111a] flex items-center justify-center p-6 font-sans">
            <div className="max-w-md w-full bg-[#1a1c2d] rounded-[2.5rem] p-10 shadow-2xl border border-slate-800 transition-all hover:border-indigo-500/30">
                
                {/* Logo and Header */}
                <div className="text-center mb-10">
                    <div className="w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center text-white font-black text-2xl mx-auto mb-4 shadow-lg shadow-indigo-500/30">S</div>
                    <h2 className="text-3xl font-black text-white tracking-tighter uppercase italic">Smart City</h2>
                    <p className="text-slate-500 mt-2 text-sm italic">Secure Resident Login</p>
                </div>

                <form onSubmit={handleLogin} className="space-y-6">
                    {/* Email Input */}
                    <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-2">Email Address</label>
                        <div className="relative">
                            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                            <input 
                                type="email" 
                                className="w-full bg-[#0f111a] border border-slate-700 rounded-2xl py-4 pl-12 pr-4 outline-none focus:border-indigo-500 text-white transition-all" 
                                placeholder="name@example.com"
                                value={email} 
                                onChange={(e) => setEmail(e.target.value)} 
                                required
                            />
                        </div>
                    </div>

                    {/* Password Input */}
                    <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-2">Password</label>
                        <div className="relative">
                            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                            <input 
                                type="password" 
                                className="w-full bg-[#0f111a] border border-slate-700 rounded-2xl py-4 pl-12 pr-4 outline-none focus:border-indigo-500 text-white transition-all" 
                                placeholder="••••••••"
                                value={password} 
                                onChange={(e) => setPassword(e.target.value)} 
                                required
                            />
                        </div>
                    </div>

                    {/* Login Button */}
                    <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-black py-5 rounded-2xl shadow-xl shadow-indigo-500/20 flex items-center justify-center gap-3 transition transform active:scale-95 uppercase tracking-widest text-xs">
                        Enter Dashboard <ArrowRight size={18} />
                    </button>
                </form>

                {/* --- NEW SIGN UP LINK --- */}
                <div className="mt-8 text-center border-t border-slate-800 pt-6">
                    <p className="text-slate-500 text-sm">
                        New resident? <Link to="/signup" className="text-indigo-400 font-bold hover:underline">Create an Account</Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;