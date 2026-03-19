import React, { useState } from 'react'
import { Link,useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { registerApi } from '../api/authApi'

const RegisterPage = () => {
    const [form, setForm] = useState({
        fullName: '', email: '',password: '',role: 'USER',
    });
    
    const[error,setError] = useState('');
    const[loading,setLoading] = useState(false);

    const {login} = useAuth();
    const navigate = useNavigate();

    const handleChange = (e) =>{
        setForm((prev) => ({...prev,[e.target.name]: e.target.value}));
    }

    const handleSubmit = async (e) =>{
        e.preventDefault();
        setError('');
        setLoading(true);
        
        try{
            const data = await registerApi(form);
            login(data);
            navigate('/dashboard');
        }catch(err){
            const errData = err.response?.data;
            if(typeof errData === 'object' && errData !== null){
                setError(Object.values(errData).join(' | '));
            }else{
                setError(errData?.error || 'Registration failed.');
            }
        }finally{
            setLoading(false);
        }
    }
    
  return (
    <div style={styles.page}>
        <div style={styles.card}>
            <div style={styles.header}>
                <div style={styles.icon}>✨</div>
                <h1 style={styles.title}>Create Account</h1>
                <p style={styles.subtitle}>Join the JWT Auth Demo</p>
            </div>

        {/* Role explanation */}
        <div style={styles.infoBox}>
            <strong>🎭 Role-Based Access Control (RBAC)</strong>
            <div style={styles.roleGrid}>
                <div style={styles.roleCard('#1a365d', '#63b3ed')}>
                    <strong>👤 USER</strong>
                    <span>Access /api/user/**</span>
                </div>
                <div style={styles.roleCard('#1a365d', '#63b3ed')}>
                    <strong>👑 ADMIN</strong>
                    <span>Access /api/user/** + /api/admin/**</span>
                </div>
            </div>
        </div>

        {error && <div style={styles.error}>⚠️ {error}</div> }

        <form onSubmit={handleSubmit} style={styles.form}>
            <div style={styles.field}>
                <label style={styles.label}>Full Name</label>
                <input type="text" name='fullName' placeholder='John Doe'
                    value={form.fullName} onChange={handleChange} required style={styles.input} />
            </div>

            <div style={styles.field}>
                <label style={styles.label}>Email</label>
                <input type="text" name="email" placeholder='john@example.com'
                    value={form.email} onChange={handleChange} required style={styles.input} />
            </div>

            <div style={styles.field}>
                <label style={styles.label}>Password <span style={styles.hint}>(min 6 characters)</span></label>
                <input name="password" type="password" placeholder="••••••••"
                    value={form.password} onChange={handleChange} required style={styles.input} />
            </div>

            <div style={styles.field}>
                <label style={styles.label}>Role</label>
                <select name="role" value={form.role} onChange={handleChange} style={styles.input}>
                    <option value="USER">👤 User (Regular Access)</option>
                    <option value="ADMIN">👑 Admin (Full Access)</option>
                </select>
            </div>

            <button type='submit' disabled={loading} style={styles.btn}>
                {loading ? '⏳ Creating account...' : '🚀 Create Account'}
            </button>

            <p style={styles.footer}>
                Already have an account?{' '}
                <Link to="/login" style={styles.footerLink}>Sign in here</Link>
            </p>
        </form>

        </div>
    </div>
  )
}

const styles = {
  page: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #0f0c29, #302b63, #24243e)',
    display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem',
  },
  card: {
    background: '#1a202c', borderRadius: '16px', padding: '2.5rem',
    width: '100%', maxWidth: '480px',
    boxShadow: '0 20px 60px rgba(0,0,0,0.5)', border: '1px solid #2d3748',
  },
  header: { textAlign: 'center', marginBottom: '1.5rem' },
  icon: { fontSize: '3rem', marginBottom: '0.5rem' },
  title: { color: '#e2e8f0', margin: '0 0 0.3rem', fontSize: '1.8rem', fontWeight: 700 },
  subtitle: { color: '#718096', margin: 0, fontSize: '0.9rem' },
  infoBox: {
    background: '#2d3748', border: '1px solid #4a5568', borderRadius: '8px',
    padding: '1rem', marginBottom: '1.5rem', color: '#a0aec0', fontSize: '0.82rem',
  },
  roleGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', marginTop: '0.75rem' },
  roleCard: (bg, color) => ({
    background: bg, borderRadius: '6px', padding: '0.6rem',
    display: 'flex', flexDirection: 'column', gap: '2px', color,
    fontSize: '0.78rem',
  }),
  error: {
    background: '#742a2a', color: '#feb2b2', padding: '0.75rem 1rem',
    borderRadius: '8px', marginBottom: '1rem', fontSize: '0.85rem',
  },
  form: { display: 'flex', flexDirection: 'column', gap: '1rem' },
  field: { display: 'flex', flexDirection: 'column', gap: '0.4rem' },
  label: { color: '#a0aec0', fontSize: '0.85rem', fontWeight: 600 },
  hint: { color: '#718096', fontWeight: 400, fontSize: '0.78rem' },
  input: {
    background: '#2d3748', border: '1px solid #4a5568', borderRadius: '8px',
    padding: '0.75rem 1rem', color: '#e2e8f0', fontSize: '0.95rem', outline: 'none',
  },
  btn: {
    background: 'linear-gradient(135deg, #48bb78, #276749)',
    color: '#fff', border: 'none', padding: '0.9rem', borderRadius: '8px',
    fontSize: '1rem', fontWeight: 700, cursor: 'pointer', marginTop: '0.5rem',
  },
  footer: { color: '#718096', textAlign: 'center', marginTop: '1.2rem', fontSize: '0.9rem' },
  footerLink: { color: '#667eea', textDecoration: 'none', fontWeight: 600 },
};


export default RegisterPage