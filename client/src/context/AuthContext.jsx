import { createContext, useContext, useEffect, useState } from 'react';
import api from '../services/api';
const AuthContext = createContext(null);
export function AuthProvider({ children }) {
 const [user,setUser]=useState(null),[loading,setLoading]=useState(true);
 useEffect(()=>{const token=localStorage.getItem('pathshala-token');if(!token){setLoading(false);return;}api.get('/auth/me').then(r=>setUser(r.data.user)).catch(()=>localStorage.removeItem('pathshala-token')).finally(()=>setLoading(false));},[]);
 const signIn=async(payload,mode='login')=>{const {data}=await api.post(`/auth/${mode}`,payload);localStorage.setItem('pathshala-token',data.token);setUser(data.user);return data.user;};
 const signOut=()=>{localStorage.removeItem('pathshala-token');setUser(null);};
 return <AuthContext.Provider value={{user,loading,signIn,signOut}}>{children}</AuthContext.Provider>;
}
export const useAuth=()=>useContext(AuthContext);
