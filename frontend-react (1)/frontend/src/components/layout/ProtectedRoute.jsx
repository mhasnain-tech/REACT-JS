import {Navigate} from 'react-router-dom';import {useAuth} from '../../context/AuthContext';import Spinner from '../ui/Spinner';
export default function ProtectedRoute({children,adminOnly}){const {user,loading}=useAuth();
if(loading)return <Spinner/>;if(!user)return <Navigate to="/login"/>;if(adminOnly&&user.role!=='admin')return <Navigate to="/"/>;return children}