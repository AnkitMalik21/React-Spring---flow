import React from 'react'
import { Navigate,useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export const ProtectedRoutes = ({children}) => {
    const {user,loading} = useAuth();
    const location = useLocation();

    if(loading)
        return <div style={styles.loading}>🔄 Loading...</div>
    
    if(!user){
        return <Navigate to='/login' state={{from:location}} replace />
    }
    return children;
};

export const AdminRoutes = ({children}) =>{
    const {user,loading,isAdmin} = useAuth();
    const location = useLocation();

    if(loading)
        return <div style={styles.loading}>🔄 Loading...</div>

    if(!user)
        return <Navigate to='login' state={{from:location}} replace/>

    if(!isAdmin)
        return <Navigate to="/unauthorized" replace/>

    return children;
}

const styles = {
  loading: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100vh',
    fontSize: '1.2rem',
    color: '#666',
  },
};