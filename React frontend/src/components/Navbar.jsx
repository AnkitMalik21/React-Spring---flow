import { Link,useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import React from 'react'

const Navbar = () => {
    const {user,logout, isAdmin} = useAuth();
    const navigate = useNavigate();

    const handleLogout = async()=>{
        await logout();
        navigate('/login');
    }
  return (
    <nav style={styles.nav}>
        <div style={styles.brand}>
            <Link to='/' style={styles.brandLink}>🔐 JWT Auth Demo</Link>
        </div>

        <div style={styles.links}>
            {
                user?(
                    <>
                    {/* Show for all logged-in users */}
                    <Link to='/dashboard' style={styles.link}>👤 Dashboard</Link>

                    {isAdmin && (
                        <Link to='/admin' style={{...styles.link, ...styles.adminLink}}>
                          🛡️ Admin Panel  
                        </Link>
                    )}

                    <span style={styles.userInfo}>
                        <span style={styles.roleBadge(user.role)}>
                            {user.role === 'ROLE_ADMIN' ? '👑 Admin' : '👤 User'}
                        </span>
                        <span style={styles.email}>{user.email}</span>
                    </span>

                    <button onClick={handleLogout} style={styles.logoutBtn}>
                        🚪 Logout
                    </button>
                    </>
                ):(
                    <>
                       <Link to='/login' style={styles.link}>Login</Link>
                       <Link to='/register' state={styles.link}>Register</Link>
                    </>
                ) 
            }
        </div>
    </nav>
  );
}

const styles = {
  nav: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '0 2rem',
    height: '60px',
    background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)',
    boxShadow: '0 2px 10px rgba(0,0,0,0.3)',
    position: 'sticky',
    top: 0,
    zIndex: 100,
  },
  brand: { fontWeight: 700, fontSize: '1.1rem' },
  brandLink: { color: '#e2e8f0', textDecoration: 'none' },
  links: { display: 'flex', alignItems: 'center', gap: '1.2rem' },
  link: { color: '#a0aec0', textDecoration: 'none', fontSize: '0.9rem',
          transition: 'color 0.2s', fontWeight: 500 },
  adminLink: { color: '#f6ad55' },
  userInfo: { display: 'flex', alignItems: 'center', gap: '0.5rem' },
  email: { color: '#718096', fontSize: '0.85rem' },
  roleBadge: (role) => ({
    background: role === 'ROLE_ADMIN' ? '#744210' : '#1a365d',
    color:      role === 'ROLE_ADMIN' ? '#f6ad55' : '#63b3ed',
    padding: '2px 8px',
    borderRadius: '12px',
    fontSize: '0.75rem',
    fontWeight: 600,
  }),
  logoutBtn: {
    background: '#e53e3e',
    color: '#fff',
    border: 'none',
    padding: '6px 14px',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '0.85rem',
    fontWeight: 600,
  },
};

export default Navbar