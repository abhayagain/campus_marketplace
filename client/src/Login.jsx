import { useState } from 'react';
import API from './api';

const Login = () => {
    const [formData, setFormData] = useState({ email: '', password: '' });

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            // Send email/password to your backend
            const res = await API.post('/auth/login', formData);
            
            // Save the token so your app "remembers" the user
            localStorage.setItem('token', res.data.token);
            
            alert('Login successful!');
            window.location.href = '/'; // Redirect to home
        } catch (err) {
            alert('Login failed. Check your credentials.');
        }
    };

    return (
        <form onSubmit={handleSubmit} style={{ margin: '20px' }}>
            <input type="email" placeholder="Email" onChange={(e) => setFormData({...formData, email: e.target.value})} required />
            <input type="password" placeholder="Password" onChange={(e) => setFormData({...formData, password: e.target.value})} required />
            <button type="submit">Log In</button>
        </form>
    );
};

export default Login;