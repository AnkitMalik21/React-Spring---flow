import React,{createContext,useContext,useState,useEffect,useCallback, Children} from "react";
import {publicApi, setAccessToken, clearAuth} from "../api/axiosInstance";
import { logoutApi } from "../api/authApi";

// 1. create the conext
const AuthContext = createContext(null);

// 2. Custom hook - any component call useAuth() to get auth state
// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () =>{
    const context = useContext(AuthContext);
    if(!context)
        throw new Error('useAuth must be used inside AuthProvider');

    return context;
};

// 3 provider component wrap the entire app
export const AuthProvider = ({children}) =>{
    const [user,setUser] = useState(null); // {email, fullName,role}
    const [loading,setLoading] = useState(true); // while restoring session

    const login = useCallback((authData) => {
        setAccessToken(authData.accessToken);
        localStorage.setItem('refreshToken',authData.refreshToken);
        localStorage.setItem('user', JSON.stringify({
            email: authData.email,
            fullName: authData.fullName,
            role: authData.role,
        }));

        setUser({
            email: authData.email,
            fullName: authData.fullName,
            role: authData.role,
        })
    },[]);

    const logout = useCallback(async() =>{
        try{
            await logoutApi();
        }catch(e){
            console.error("Logout failed", e);
        }
        clearAuth();
        setUser(null);
    },[]);

    useEffect(()=>{
        const restoreSession = async() =>{
            const refreshToken = localStorage.getItem('refreshToken');
            const savedUser = localStorage.getItem('user');

            if(!refreshToken || !savedUser){
                setLoading(false);
                return;
            }

            try{
                //silently get a new access token
                const response = await publicApi.post('/api/auth/refresh',{refreshToken});
                const {accessToken, refreshToken: newRefreshToken} = response.data;

                setAccessToken(accessToken);
                localStorage.setItem('refreshToken', newRefreshToken);
                setUser(JSON.parse(savedUser));
            }catch(error){
                console.error("Session restore failed", error);
                clearAuth();
                setUser(null);
            }finally{
                setLoading(false);
            }
        };

        restoreSession();
    },[]);

    const isAdmin = user?.role === 'ROLE_ADMIN';
    const isUser = user?.role === 'ROLE_USER' || isAdmin;

    return(
        <AuthContext.Provider value={{user,loading,login,logout,isAdmin,isUser}}>
            {children}
        </AuthContext.Provider>
    )
}
