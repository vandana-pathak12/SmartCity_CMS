import axios from 'axios';

// The URL where your Node.js server is running
const API_URL = "http://localhost:5000/api/complaints";

export const submitComplaint = async (formData) => {
    return await axios.post(`${API_URL}/submit`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
    });
};

export const getComplaints = async () => {
    return await axios.get(`${API_URL}/all`);
};