import React, { useState } from 'react';
import { submitComplaint } from '../api';
import { Camera, Send, MapPin, CheckCircle, AlertCircle } from 'lucide-react';

const ComplaintForm = () => {
    const [description, setDescription] = useState('');
    const [image, setImage] = useState(null);
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState({ type: '', msg: '' });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setStatus({ type: '', msg: '' });

        const formData = new FormData();
        formData.append('description', description);
        formData.append('image', image);

        try {
            await submitComplaint(formData);
            setStatus({ type: 'success', msg: '✅ Reported successfully! AI is analyzing...' });
            setDescription('');
            setImage(null);
        } catch (error) {
            setStatus({ type: 'error', msg: '❌ Failed to submit. Please try again.' });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-lg mx-auto bg-white shadow-2xl rounded-3xl overflow-hidden border border-slate-100">
            {/* Blue Header */}
            <div className="bg-gradient-to-r from-blue-700 to-indigo-800 p-8 text-white text-center">
                <h2 className="text-3xl font-bold tracking-tight">Report a Civic Issue</h2>
                <p className="text-blue-100 mt-2 text-sm opacity-90">AI-Powered Smart City Management</p>
            </div>

            <form onSubmit={handleSubmit} className="p-8 space-y-6">
                {/* Text Area */}
                <div>
                    <label className="text-sm font-semibold text-slate-700 flex items-center gap-2 mb-2">
                        <AlertCircle size={16} className="text-blue-600" /> What is the problem?
                    </label>
                    <textarea 
                        className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all outline-none min-h-[120px]"
                        placeholder="E.g. Street light broken near the park gate..."
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        required
                    />
                </div>

                {/* File Upload Box */}
                <div>
                    <label className="text-sm font-semibold text-slate-700 mb-2 block">Upload Evidence (Photo)</label>
                    <div className="relative group">
                        <input 
                            type="file" 
                            accept="image/*"
                            onChange={(e) => setImage(e.target.files[0])}
                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                        />
                        <div className={`border-2 border-dashed rounded-2xl p-6 text-center transition-all ${image ? 'border-green-400 bg-green-50' : 'border-slate-300 group-hover:border-blue-400 group-hover:bg-blue-50'}`}>
                            <Camera className={`mx-auto mb-2 ${image ? 'text-green-500' : 'text-slate-400'}`} size={40} />
                            <p className="text-sm text-slate-500">
                                {image ? `Selected: ${image.name}` : "Tap to capture or upload photo"}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Submit Button */}
                <button 
                    disabled={loading}
                    type="submit" 
                    className={`w-full py-4 rounded-2xl font-bold text-white flex items-center justify-center gap-3 shadow-lg transition-all transform active:scale-95 ${loading ? 'bg-slate-400' : 'bg-blue-600 hover:bg-blue-700 hover:shadow-blue-200'}`}
                >
                    {loading ? "Processing..." : <><Send size={20} /> Submit Report</>}
                </button>

                {/* Success/Error Message */}
                {status.msg && (
                    <div className={`p-4 rounded-xl text-center text-sm font-medium animate-bounce ${status.type === 'success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                        {status.msg}
                    </div>
                )}
            </form>
        </div>
    );
};

export default ComplaintForm;