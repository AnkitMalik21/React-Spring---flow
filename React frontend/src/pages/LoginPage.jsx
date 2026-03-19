import React, { useState } from 'react'
import { Link,useNavigate,useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { loginApi } from '../api/authApi'


const LoginPage = () => {
    const[form, setForm]   = useState({email: '', password: ''});
    const[error, setError] = useState('');
    const[loading, setLoading] = useState(false);

    const {login} = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    const from = location.state?.from?.pathname || '/dashboard';

    const handleChange = (e) =>{
        setForm((prev)=> ({...prev, [e.target.name]: e.target.value}));
    }

    const handleSubmit = async (e) =>{
        e.preventDefault();
        setError('');
        setLoading(true);

        try{
            const data = await loginApi(form);
            login(data);
            navigate(from,{replace:true})
        }catch(err){
            setError(err.response?.data?.error || 'Login failed. Please try again.');
        }finally{
            setLoading(false);
        }
    };
  return (
    <div style={styles.page}>
        <div style={styles.card}>
            {/* Header */}
            <div style={styles.header}>
                <div style={styles.icon}>🔐</div>
                <h1 style={styles.title}>Welcome Back</h1>
                <p style={styles.subtitle}>Sign in to out account</p>
            </div>

            {/* Jwt flow Explanation Box */}
            <div style={styles.infoBox}>
                <strong>💡 What happens on login?</strong>
                <ol style={styles.infoList}>
                    <li>Server verifies email + Bcrypt password</li>
                    <li>Server creates <code>accessToken</code> (JWT, 15 MIN) </li>
                    <li>Server creates <code>refreshToken</code> (UUID  in DB, 7 DAYS)</li>
                    <li>Both token sent back to broser</li>
                </ol>
            </div>

            {/* error Message */}
            {error && <div style={styles.error}>⚠️ {error}</div> }

            {/* Login form */}
            <form onSubmit={handleSubmit} style={styles.form}>
                <div style={styles.field}>
                    <label style={styles.label}>Email</label>
                    <input
                        name="email"
                        type="email"
                        placeholder="john@example.com"
                        value={form.email}
                        onChange={handleChange}
                        required 
                        style={styles.input}
                    />
                </div>

                <div style={styles.field}>
                    <label style={styles.label}>Password</label>
                    <input
                        name="password"
                        type="password"
                        placeholder="••••••••"
                        value={form.password}
                        onChange={handleChange}
                        required 
                        style={styles.input}
                    />
                </div>

                <button type="submit" disabled={loading} style={styles.btn}>
                    {loading ? '⏳ Signing in...' : '🚀 Sign In'}
                </button>
            </form>

            <p style={styles.footer}>
                Don't have an account? {' '}
                <Link to='/register' style={styles.footerLink}>Register here</Link>
            </p>

            {/* Demo credential */}
            <div style={styles.demoBox}>
                <strong>🧪 Demo Credentials</strong>
                <p>Register with any email, then try admin role by passing "ADMIN" as role.</p>
            </div>

        </div>
    </div>
  )
}

const styles = {
  page: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #0f0c29, #302b63, #24243e)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '2rem',
  },
  card: {
    background: '#1a202c',
    borderRadius: '16px',
    padding: '2.5rem',
    width: '100%',
    maxWidth: '460px',
    boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
    border: '1px solid #2d3748',
  },
  header: { textAlign: 'center', marginBottom: '1.5rem' },
  icon: { fontSize: '3rem', marginBottom: '0.5rem' },
  title: { color: '#e2e8f0', margin: '0 0 0.3rem', fontSize: '1.8rem', fontWeight: 700 },
  subtitle: { color: '#718096', margin: 0, fontSize: '0.9rem' },
  infoBox: {
    background: '#2d3748',
    border: '1px solid #4a5568',
    borderRadius: '8px',
    padding: '1rem',
    marginBottom: '1.5rem',
    color: '#a0aec0',
    fontSize: '0.82rem',
  },
  infoList: { margin: '0.5rem 0 0', paddingLeft: '1.2rem', lineHeight: 1.8 },
  error: {
    background: '#742a2a',
    color: '#feb2b2',
    padding: '0.75rem 1rem',
    borderRadius: '8px',
    marginBottom: '1rem',
    fontSize: '0.9rem',
  },
  form: { display: 'flex', flexDirection: 'column', gap: '1rem' },
  field: { display: 'flex', flexDirection: 'column', gap: '0.4rem' },
  label: { color: '#a0aec0', fontSize: '0.85rem', fontWeight: 600 },
  input: {
    background: '#2d3748',
    border: '1px solid #4a5568',
    borderRadius: '8px',
    padding: '0.75rem 1rem',
    color: '#e2e8f0',
    fontSize: '0.95rem',
    outline: 'none',
  },
  btn: {
    background: 'linear-gradient(135deg, #667eea, #764ba2)',
    color: '#fff',
    border: 'none',
    padding: '0.9rem',
    borderRadius: '8px',
    fontSize: '1rem',
    fontWeight: 700,
    cursor: 'pointer',
    marginTop: '0.5rem',
  },
  footer: { color: '#718096', textAlign: 'center', marginTop: '1.2rem', fontSize: '0.9rem' },
  footerLink: { color: '#667eea', textDecoration: 'none', fontWeight: 600 },
  demoBox: {
    background: '#1a3a1a',
    border: '1px solid #276749',
    borderRadius: '8px',
    padding: '0.85rem',
    marginTop: '1.2rem',
    color: '#9ae6b4',
    fontSize: '0.8rem',
  },
};

export default LoginPage