import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { getAdminDashboard, getAllUsers, getAdminStats } from '../api/authApi';

const AdminDashboard = () => {
    const {user} = useAuth();
    const [dashboard, setDashboard] = useState(null);
    const [users, setUsers] = useState([]);
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(()=>{
        const fetchAll = async() =>{
            try{
               const[dash,allUsers,serverStats] = await Promise.all([
                  getAdminDashboard(),
                  getAllUsers(),
                  getAdminStats(),
               ]);
               setDashboard(dash);
               setUsers(allUsers);
               setStats(serverStats);
            }catch(err){
                //this is done for safety purpose if the axios return an empty err object from server it return undefined instead of 
                //crashing the whole system
                setError(err.response?.data?.error || "Failed to load admin data.");
            }finally{
                setLoading(false);
            }
        }
        fetchAll();
    },[]);

    if (loading)
        return <div style={styles.loadingScreen}>⏳ Loading Admin Panel...</div>
  
    return (
       <div style={styles.page}>
          <div style={styles.container}>

            //admin banner
            <div style={styles.banner}>
                <div>
                    <h1 style={styles.title}>🛡️ Admin Control Panel</h1>
                    <p style={styles.subtitle}>
                        Logged in as <strong style={{ color: '#f6ad55' }}>{user?.email}</strong>
                        {' — '}Full system access granted
                    </p>
                </div>
                <div style={styles.adminBadge}>👑 ADMINISTRATOR</div>
            </div>

            {/* RBAC Explanation */}
            <div style={styles.rbacCard}>
                <h2 style={styles.cardTitle}>🔒 How Role-Based Access Control Works</h2>
                
                <div style={styles.rbacGrid}>
                    <div style={styles.rbacItem('#2b6cb0')}>
                        <strong style={{ color: '#63b3ed' }}>Frontend Guard</strong>
                        <code style={styles.code}>{`<AdminRoute>`}</code>
                        <span>Redirects ROLE_USER to /unauthorized before rendering this page</span>
                    </div>
                    <div style={styles.rbacItem('#276749')}>
                        <strong style={{ color: '#68d391' }}>Security Config</strong>
                        <code style={styles.code}>.hasAuthority("ROLE_ADMIN")</code>
                        <span>Returns 403 if any non-admin token hits /api/admin/**</span>
                     </div>
                    <div style={styles.rbacItem('#744210')}>
                        <strong style={{ color: '#f6ad55' }}>JWT Claim</strong>
                        <code style={styles.code}>{`{ "role": "ROLE_ADMIN" }`}</code>
                        <span>Role is embedded in the JWT payload, verified on every request</span>
                    </div>
                </div>
            </div>

            {error && <div style={styles.error}>⚠️ {error}</div>}
             
            {/* Stats Grid */}

            {stats && (
                <div style={styles.statsGrid}>
                    <StatCard icon="👥" label="Total Users"  value={stats.totalUsers}  color="#2b6cb0" />
                    <StatCard icon="👑" label="Admins"        value={stats.adminCount}  color="#744210" />
                    <StatCard icon="👤" label="Regular Users" value={stats.userCount}   color="#276749" />
                    <StatCard icon="🟢" label="Server Status" value={stats.serverStatus} color="#553c9a" />
                </div>
            )}

            {/* Users table */}
            {users.length>0 &&(
                <div style={styles.tableCard}>
                    <h2 style={styles.cardTitle}>👥 All Registered Users — GET /api/admin/users</h2>
                    <p style={styles.cardSub}>Only admins can see this list. Regular users get 403 Forbidden.</p>
                    <table style={styles.table}>
                        <thead>
                            <tr style={styles.tableHead}>
                                <th style={styles.th}>ID</th>
                                <th style={styles.th}>Full Name</th>
                                <th style={styles.th}>Email</th>
                                <th style={styles.th}>Role</th>
                            </tr>
                        </thead>
                        
                        <tbody>
                            {users.map((u, i) => (
                                <tr key={u.id} style={{background: i%2 === 0 ? '#1a202c' : '#2d3748'}}>
                                    <td style={styles.td}>{u.id}</td>
                                    <td style={styles.td}>{u.fullName}</td>
                                    <td style={styles.td}>{u.email}</td>
                                    <td style={styles.td}>
                                        <span style={styles.badge(u.role)}>
                                            {u.role === 'ROLE_ADMIN' ? '👑 Admin' : '👤 User'}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>

                    </table>
                </div>
            )}

            {/* ADMIN API RESPONSE */}
            {dashboard && (
                <div style={styles.apiCard}>
                    <h2 style={styles.cardTitle}>📡 Live API Response — GET /api/admin/dashboard</h2>
                    <div style={styles.jsonBox}>
                        <pre style={styles.json}>{JSON.stringify(dashboard,null,2)}</pre>
                    </div>
                </div>
            )}

          </div>
       </div>    
    )
}

const StatCard = ({icon, label, value, color}) => {
    <div style={{ background: '#1a202c', border: `1px solid ${color}50`,
    borderTop: `3px solid ${color}`, borderRadius: '10px', padding: '1.3rem',
    textAlign: 'center' }}>
        <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>{icon}</div>
    <div style={{ color: '#a0aec0', fontSize: '0.82rem', textTransform: 'uppercase',
      letterSpacing: '0.5px', marginBottom: '0.3rem' }}>{label}</div>
    <div style={{ color: '#e2e8f0', fontSize: '1.4rem', fontWeight: 700 }}>{value}</div>
    </div>
}

const styles = {
  page: { minHeight: '100vh', background: '#0f1117', padding: '2rem' },
  container: { maxWidth: '1000px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '1.5rem' },
  loadingScreen: { minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
    background: '#0f1117', color: '#a0aec0', fontSize: '1.2rem' },
  banner: {
    background: 'linear-gradient(135deg, #2d1b00, #3d2200)',
    border: '1px solid #744210', borderRadius: '12px', padding: '1.8rem 2rem',
    display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem',
  },
  title: { color: '#f6ad55', margin: '0 0 0.3rem', fontSize: '1.7rem', fontWeight: 700 },
  subtitle: { color: '#d69e2e', margin: 0, fontSize: '0.9rem' },
  adminBadge: {
    background: '#744210', color: '#f6ad55', padding: '0.5rem 1.2rem',
    borderRadius: '8px', fontWeight: 800, fontSize: '0.85rem', letterSpacing: '1px',
    border: '1px solid #b7791f',
  },
  rbacCard: { background: '#1a202c', border: '1px solid #2d3748', borderRadius: '12px', padding: '1.8rem' },
  cardTitle: { color: '#e2e8f0', margin: '0 0 0.4rem', fontSize: '1.1rem', fontWeight: 700 },
  cardSub: { color: '#718096', margin: '0 0 1.2rem', fontSize: '0.85rem' },
  rbacGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' },
  rbacItem: (border) => ({
    background: '#2d3748', borderLeft: `3px solid ${border}`, borderRadius: '6px',
    padding: '0.9rem', display: 'flex', flexDirection: 'column', gap: '0.4rem',
    color: '#a0aec0', fontSize: '0.82rem',
  }),
  code: {
    background: '#0f1117', padding: '3px 8px', borderRadius: '4px',
    fontFamily: 'monospace', fontSize: '0.78rem', color: '#68d391',
  },
  error: { background: '#742a2a', color: '#feb2b2', padding: '0.75rem', borderRadius: '8px' },
  statsGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem' },
  tableCard: { background: '#1a202c', border: '1px solid #2d3748', borderRadius: '12px', padding: '1.8rem', overflow: 'auto' },
  table: { width: '100%', borderCollapse: 'collapse', marginTop: '0.5rem' },
  tableHead: { background: '#2d3748' },
  th: { color: '#a0aec0', padding: '0.7rem 1rem', textAlign: 'left', fontSize: '0.8rem',
    textTransform: 'uppercase', letterSpacing: '0.5px' },
  td: { color: '#e2e8f0', padding: '0.7rem 1rem', fontSize: '0.88rem' },
  badge: (role) => ({
    background: role === 'ROLE_ADMIN' ? '#744210' : '#1a365d',
    color: role === 'ROLE_ADMIN' ? '#f6ad55' : '#63b3ed',
    padding: '2px 8px', borderRadius: '12px', fontSize: '0.78rem', fontWeight: 600,
  }),
  apiCard: { background: '#1a202c', border: '1px solid #2d3748', borderRadius: '12px', padding: '1.8rem' },
  jsonBox: { background: '#0f1117', borderRadius: '8px', padding: '1rem', marginTop: '0.5rem' },
  json: { color: '#68d391', margin: 0, fontSize: '0.82rem', overflowX: 'auto' },
};

export default AdminDashboard;