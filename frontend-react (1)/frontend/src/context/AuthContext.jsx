import {createContext,useContext,useEffect,useState,useCallback} from 'react';
import {authApi,userApi} from '../api/services';
const Ctx=createContext(null);
export const useAuth=()=>useContext(Ctx);
const safe=u=>({id:u._id,username:u.username,email:u.email,role:(u.role||'').toLowerCase(),age:u.age,isEmailVerified:!!u.isEmailVerified});
export function AuthProvider({children}){
 const [user,setUser]=useState(null);const [loading,setLoading]=useState(!!localStorage.getItem('token'));
 const loadMe=useCallback(async()=>{try{const {data}=await userApi.me();const u=safe(data.data);setUser(u);return u}catch{localStorage.removeItem('token');setUser(null);return null}finally{setLoading(false)}},[]);
 useEffect(()=>{if(localStorage.getItem('token'))loadMe()},[loadMe]);
 const login=async d=>{const {data}=await authApi.login(d);localStorage.setItem('token',data.token);return loadMe()};
 const logout=()=>{localStorage.removeItem('token');setUser(null)};
 return <Ctx.Provider value={{user,loading,login,logout,reload:loadMe,isAdmin:user?.role==='admin'}}>{children}</Ctx.Provider>}