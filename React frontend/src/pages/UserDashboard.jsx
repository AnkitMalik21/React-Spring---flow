import { useEffect, useState } from "react"
import React from 'react'
import { useAuth } from "../context/AuthContext"
import { getUserDashBoard } from "../api/authApi"

const UserDashboard = () => {
    const {user, isAdmin}  = useAuth();
    const [data, setData]  = useState(true);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(()=>{
        const fetchDashboard = async() =>{
            try{
                const result = await getUserDashBoard();
                setData(result);
            }catch(err){
                console.error("Dashboard error:", err);
                setError('Failed to load dashboard data.');
            }finally{
                setLoading(false);
            }
        };
        fetchDashboard();
    },[]);
  
    return (
    <div style={styles.page}>
        <div style={styles.container}>
            {/* Welcome Banner */}

            <div style={styles.banner}>
                <div>
                    <h1 style={styles.welcomeTitle}>👋 Welcome, {user?.fullName}!</h1>
                    <p style={styles.welcomeSub}>
                        You are logged in as{' '}
                        <span style={styles.roleBadge(user?.role)}>
                            {user?.role === 'ROLE_ADMIN' ? '👑 Admin' : '👤 User'}
                        </span>
                    </p>
                </div>

                {
                    isAdmin && (
                        <a href="/admin" style={styles.adminBtn}>
                            🛡️ Go to Admin Panel →
                        </a>
                    )
                }
            </div>

            {/* How JWT Works Explainer */}
            <div style={styles.explainerGrid}>
                <ExplainerCard 
                    step="1" icon="📤"
                    title="Request Sent"
                    desc='Your browser adds "Authorization: Bearer <JWT>" header to every API call automatically.'
                    color="#2b6cb0"
                />
                <ExplainerCard
                    step="2" icon="🔍"
                    title="Filter Checks Token"
                    desc="JwtAuthFilter intercepts the request, extracts & verifies the JWT signature and expiry."
                    color="#276749"
                />
                <ExplainerCard
                    step="3" icon="👮"
                    title="Role Checked"
                    desc="Spring Security checks if the user's role (ROLE_USER or ROLE_ADMIN) allows access to the endpoint."
                    color="#744210"
                />
                <ExplainerCard
                    step="4" icon="✅"
                    title="Response Returned"
                    desc="If authorized, the controller runs and sends back the protected data."
                    color="#553c9a"
                />
            </div>

            {/* API Response Card */}

            <div style={styles.apiCard}>
                <h2 style={styles.sectionTitle}>📡 Live API Response — GET /api/user/dashboard</h2>
                <p style={styles.sectionSub}>This data came from a protected Spring Boot endpoint using JWT.</p>

                {loading && <div style={styles.loading}>⏳ Loading protected data...</div> }
                {error && <div style={styles.error}>⚠️ {error}</div> }
                {data && (
                    <div style={styles.responseGrid}>
                        {Object.entries(data).map(([key, value]) =>(
                            <div key={key} style={styles.responseItem}>
                                <span style={styles.responseKey}>{key}</span>
                                <span style={styles.responseValue}>{String(value)}</span>
                            </div>
                        ))}
                    </div>
                )}

                {/* Raw JSON Display */}
                {data && (
                    <div style={styles.jsonBox}>
                        <div style={styles.jsonLabel}>Raw JSON Response: </div>
                        <pre style={styles.json}>{JSON.stringify(data,null,2)}</pre>
                    </div>
                )}
            </div>

            {/* Token Info Card */}
            <div style={styles.tokenCard}>
                <h2 style={styles.sectionTitle}>🎟️ Your Token Info</h2>
                <div style={styles.tokenGrid}>
                    <div style={styles.tokenItem}>
                        <span style={styles.tokenLabel}>Access Token</span>
                        <span style={styles.tokenValue}>Stored in memory (not localStorage)</span>
                        <span style={styles.tokenMeta}>⚡ Expires in 15 minutes</span>
                    </div>

                    <div style={styles.tokenItem}>
                        <span style={styles.tokenLabel}>Refresh Token</span>
                        <span style={styles.tokenValue}>Stored in localStorage + DB</span>
                        <span style={styles.tokenMeta}> 🗓️ Expires in 7 days</span>
                    </div>

                    <div style={styles.tokenItem}>
                        <span style={styles.tokenLabel}>Auto Refresh</span>
                        <span style={styles.tokenValue}>When access token expires → auto refresh </span>
                        <span style={styles.tokenMeta}>🔄 Zero user disruption</span>
                    </div>

                </div>
            </div>

        </div>
    </div>
  )
}

const ExplainerCard = ({ step, icon, title, desc, color }) => (
  <div style={{ background: '#1a202c', border: `1px solid ${color}40`,
    borderTop: `3px solid ${color}`, borderRadius: '10px', padding: '1.2rem' }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
      <span style={{ background: color, color: '#fff', borderRadius: '50%',
        width: '22px', height: '22px', display: 'flex', alignItems: 'center',
        justifyContent: 'center', fontSize: '0.7rem', fontWeight: 700, flexShrink: 0 }}>
        {step}
      </span>
      <span style={{ fontSize: '1.2rem' }}>{icon}</span>
      <strong style={{ color: '#e2e8f0', fontSize: '0.9rem' }}>{title}</strong>
    </div>
    <p style={{ color: '#a0aec0', fontSize: '0.82rem', margin: 0, lineHeight: 1.5 }}>{desc}</p>
  </div>
);

const styles = {
  page: { minHeight: '100vh', background: '#0f1117', padding: '2rem' },
  container: { maxWidth: '960px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '1.5rem' },
  banner: {
    background: 'linear-gradient(135deg, #1a202c, #2d3748)',
    border: '1px solid #4a5568', borderRadius: '12px', padding: '1.8rem 2rem',
    display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem',
  },
  welcomeTitle: { color: '#e2e8f0', margin: '0 0 0.3rem', fontSize: '1.6rem', fontWeight: 700 },
  welcomeSub: { color: '#718096', margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' },
  roleBadge: (role) => ({
    background: role === 'ROLE_ADMIN' ? '#744210' : '#1a365d',
    color: role === 'ROLE_ADMIN' ? '#f6ad55' : '#63b3ed',
    padding: '2px 10px', borderRadius: '12px', fontSize: '0.8rem', fontWeight: 700,
  }),
  adminBtn: {
    background: 'linear-gradient(135deg, #d69e2e, #b7791f)', color: '#fff',
    padding: '0.6rem 1.2rem', borderRadius: '8px', textDecoration: 'none',
    fontWeight: 700, fontSize: '0.9rem',
  },
  explainerGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' },
  apiCard: {
    background: '#1a202c', border: '1px solid #2d3748', borderRadius: '12px', padding: '1.8rem',
  },
  sectionTitle: { color: '#e2e8f0', margin: '0 0 0.3rem', fontSize: '1.15rem', fontWeight: 700 },
  sectionSub: { color: '#718096', margin: '0 0 1.2rem', fontSize: '0.85rem' },
  loading: { color: '#a0aec0', textAlign: 'center', padding: '2rem' },
  error: { background: '#742a2a', color: '#feb2b2', padding: '0.75rem', borderRadius: '8px' },
  responseGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0.8rem', marginBottom: '1rem' },
  responseItem: {
    background: '#2d3748', borderRadius: '8px', padding: '0.9rem',
    display: 'flex', flexDirection: 'column', gap: '0.3rem',
  },
  responseKey: { color: '#63b3ed', fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px' },
  responseValue: { color: '#e2e8f0', fontSize: '0.9rem' },
  jsonBox: { background: '#0f1117', borderRadius: '8px', padding: '1rem', marginTop: '0.5rem' },
  jsonLabel: { color: '#718096', fontSize: '0.78rem', marginBottom: '0.5rem', fontWeight: 600 },
  json: { color: '#68d391', margin: 0, fontSize: '0.82rem', overflowX: 'auto' },
  tokenCard: {
    background: '#1a202c', border: '1px solid #2d3748', borderRadius: '12px', padding: '1.8rem',
  },
  tokenGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' },
  tokenItem: {
    background: '#2d3748', borderRadius: '8px', padding: '1rem',
    display: 'flex', flexDirection: 'column', gap: '0.4rem',
  },
  tokenLabel: { color: '#63b3ed', fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase' },
  tokenValue: { color: '#e2e8f0', fontSize: '0.88rem' },
  tokenMeta: { color: '#68d391', fontSize: '0.78rem' },
};

export default UserDashboard