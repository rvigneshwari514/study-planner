import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../api';

export default function AuthPage({ isRegister }) {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const bind = key => ({ value: form[key], required: true, onChange: e => setForm({ ...form, [key]: e.target.value }) });

  async function submit(e) {
    e.preventDefault();
    if (isRegister && !form.name.trim()) return setError('Enter your name');
    if (form.password.length < 6) return setError('Password must be at least 6 characters');
    try {
      const data = await api(isRegister ? '/auth/register' : '/auth/login', 'POST', form);
      localStorage.setItem('token', data.token);
      localStorage.setItem('name', data.name);
      navigate('/');
    } catch (err) { setError(err.message); }
  }

  return (
    <main className="narrow">
      <h1>{isRegister ? 'Create your account' : 'Log in to Study Planner'}</h1>
      <form onSubmit={submit}>
        {isRegister && <label>Name<input {...bind('name')} /></label>}
        <label>Email<input type="email" {...bind('email')} /></label>
        <label>Password<input type="password" {...bind('password')} /></label>
        {error && <p className="error">{error}</p>}
        <button>{isRegister ? 'Register' : 'Log in'}</button>
      </form>
      <p>{isRegister ? <Link to="/login">I already have an account</Link> : <Link to="/register">Create an account</Link>}</p>
    </main>
  );
}
