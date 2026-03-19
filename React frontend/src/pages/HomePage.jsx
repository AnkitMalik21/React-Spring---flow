import React from 'react'
import { Link } from 'react-router-dom';
import {useAuth} from '../context/AuthContext';

export const HomePage = () => {
    const {user, isAdmin} = useAuth();
    
    return (
      <div style={styles.page}>
        <div style={styles.container}>
            
            <div style={styles.hero}>
                <h1 style={styles.heroTitle}>🔐 JWT Auth Full Stack Demo</h1>
                <p style={styles.heroSub}>
                    Spring Boot + PostgreSQL + React · JWT + Refresh Token + Role-Based Access Control
                </p>

                <div style={styles.heroBtns}>
                    {user ? (
                        <>
                            <Link to="/dashboard" style={styles.primaryBtn}>👤 My Dashboard</Link>
                            {isAdmin && <Link to='/admin' style={styles.adminBtn}>🛡️ Admin Panel</Link> }
                        </>
                    ):(
                        <>
                            <Link to='/login' style={styles.primaryBtn}>🚀 Login</Link>
                            <Link to='/register' style={styles.secondaryBtn}>✨ Register</Link>
                        </>
                    )}    
                </div>
            </div>

            {/* Architecture Flow */}
            <div style={styles.archCard}>
                <h2 style={styles.cardTitle}>🏗️ Architecture Overview</h2>
                <div style={styles.flowBox}>
                    {[
                        { icon: '⚛️',  label: 'React Frontend',    desc: 'Axios + Context API' },
                        { icon: '→',   label: '',                   desc: '',  isArrow: true },
                        { icon: '🔑',  label: 'JWT Filter',         desc: 'Validates every request' },
                        { icon: '→',   label: '',                   desc: '',  isArrow: true },
                        { icon: '🛡️',  label: 'Spring Security',    desc: 'Role-based authorization' },
                        { icon: '→',   label: '',                   desc: '',  isArrow: true },
                        { icon: '🍃',  label: 'Spring Boot API',    desc: 'REST Controllers' },
                        { icon: '→',   label: '',                   desc: '',  isArrow: true },
                        { icon: '🐘',  label: 'PostgreSQL',         desc: 'Users + Refresh Tokens' },
                    ].map((item, i) => item.isArrow ? (
                        <div key={i} style={styles.arrow}>→</div>
                    ):(
                        <div key={i} style={styles.flowBox}>
                            <span style={{fontSize: '1.8rem'}}>{item.icon}</span>
                            <strong style={styles.flowLabel}>{item.label}</strong>
                            <span style={styles.flowDesc}>{item.desc}</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* API Endpoints */}
        <div style={styles.endpointsCard}>
          <h2 style={styles.cardTitle}>📡 API Endpoints</h2>
          <div style={styles.endpointsList}>
            {[
              { method: 'POST', path: '/api/auth/register', desc: 'Register new user', auth: 'Public' },
              { method: 'POST', path: '/api/auth/login',    desc: 'Login & get tokens',  auth: 'Public' },
              { method: 'POST', path: '/api/auth/refresh',  desc: 'Refresh access token', auth: 'Public' },
              { method: 'POST', path: '/api/auth/logout',   desc: 'Invalidate refresh token', auth: '🔐 Authenticated' },
              { method: 'GET',  path: '/api/user/dashboard', desc: 'User dashboard data', auth: '👤 USER + ADMIN' },
              { method: 'GET',  path: '/api/admin/dashboard', desc: 'Admin dashboard', auth: '👑 ADMIN only' },
              { method: 'GET',  path: '/api/admin/users',    desc: 'List all users',  auth: '👑 ADMIN only' },
              { method: 'GET',  path: '/api/admin/stats',    desc: 'Server stats',    auth: '👑 ADMIN only' },
            ].map((ep, i) => (
              <div key={i} style={styles.endpoint}>
                <span style={styles.method(ep.method)}>{ep.method}</span>
                <code style={styles.path}>{ep.path}</code>
                <span style={styles.desc}>{ep.desc}</span>
                <span style={styles.authLabel}>{ep.auth}</span>
              </div>
            ))}
          </div>
        </div>
        </div>

      </div>
    )
}

/**
 * ✅ UNAUTHORIZED PAGE
 * Shown when ROLE_USER tries to access an admin-only route.
 */
export const UnauthorizedPage = () => (
  <div style={{ minHeight: '100vh', background: '#0f1117', display: 'flex',
    alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '1rem' }}>
    <div style={{ fontSize: '4rem' }}>🚫</div>
    <h1 style={{ color: '#fc8181', margin: 0 }}>403 — Access Denied</h1>
    <p style={{ color: '#a0aec0', textAlign: 'center', maxWidth: '400px' }}>
      You don't have permission to view this page.
      This endpoint requires <strong style={{ color: '#f6ad55' }}>ROLE_ADMIN</strong>.
    </p>
    <p style={{ color: '#718096', fontSize: '0.85rem', textAlign: 'center', maxWidth: '400px' }}>
      💡 The backend also returns <code style={{ color: '#68d391' }}>403 Forbidden</code> if you try
      to call <code style={{ color: '#68d391' }}>/api/admin/**</code> directly with a user token.
    </p>
    <Link to="/dashboard" style={{ color: '#667eea', textDecoration: 'none', fontWeight: 600 }}>
      ← Back to Dashboard
    </Link>
  </div>
);

const styles = {
  page: { minHeight: '100vh', background: '#0f1117', padding: '2rem' },
  container: { maxWidth: '960px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '1.5rem' },
  hero: {
    background: 'linear-gradient(135deg, #1a1a2e, #16213e, #0f3460)',
    borderRadius: '16px', padding: '3rem 2rem', textAlign: 'center',
    border: '1px solid #2d3748',
  },
  heroTitle: { color: '#e2e8f0', margin: '0 0 0.75rem', fontSize: '2.2rem', fontWeight: 800 },
  heroSub: { color: '#718096', margin: '0 0 2rem', fontSize: '1rem', lineHeight: 1.6 },
  heroBtns: { display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' },
  primaryBtn: { background: 'linear-gradient(135deg, #667eea, #764ba2)',
    color: '#fff', padding: '0.8rem 2rem', borderRadius: '8px', textDecoration: 'none', fontWeight: 700 },
  secondaryBtn: { background: 'transparent', color: '#667eea',
    padding: '0.8rem 2rem', borderRadius: '8px', textDecoration: 'none', fontWeight: 700,
    border: '2px solid #667eea' },
  adminBtn: { background: 'linear-gradient(135deg, #d69e2e, #b7791f)',
    color: '#fff', padding: '0.8rem 2rem', borderRadius: '8px', textDecoration: 'none', fontWeight: 700 },
  archCard: { background: '#1a202c', border: '1px solid #2d3748', borderRadius: '12px', padding: '1.8rem' },
  cardTitle: { color: '#e2e8f0', margin: '0 0 1.2rem', fontSize: '1.1rem', fontWeight: 700 },
  flowGrid: { display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' },
  flowBox: { background: '#2d3748', borderRadius: '8px', padding: '0.8rem 1rem',
    display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.2rem', minWidth: '110px' },
  flowLabel: { color: '#e2e8f0', fontSize: '0.78rem', textAlign: 'center' },
  flowDesc: { color: '#718096', fontSize: '0.7rem', textAlign: 'center' },
  arrow: { color: '#4a5568', fontSize: '1.2rem', fontWeight: 700 },
  endpointsCard: { background: '#1a202c', border: '1px solid #2d3748', borderRadius: '12px', padding: '1.8rem' },
  endpointsList: { display: 'flex', flexDirection: 'column', gap: '0.5rem' },
  endpoint: { display: 'flex', alignItems: 'center', gap: '0.8rem', padding: '0.65rem',
    background: '#2d3748', borderRadius: '6px', flexWrap: 'wrap' },
  method: (m) => ({
    background: m === 'GET' ? '#276749' : '#1a365d',
    color: m === 'GET' ? '#68d391' : '#63b3ed',
    padding: '2px 8px', borderRadius: '4px', fontSize: '0.72rem',
    fontWeight: 800, fontFamily: 'monospace', minWidth: '42px', textAlign: 'center',
  }),
  path: { color: '#e2e8f0', fontFamily: 'monospace', fontSize: '0.83rem', flex: 1, minWidth: '200px' },
  desc: { color: '#718096', fontSize: '0.82rem', flex: 1 },
  authLabel: { color: '#a0aec0', fontSize: '0.78rem', fontWeight: 600 },
};
