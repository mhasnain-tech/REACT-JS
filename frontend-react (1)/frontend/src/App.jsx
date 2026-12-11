import {Routes,Route,Navigate} from 'react-router-dom';
import Navbar from './components/layout/Navbar';import ProtectedRoute from './components/layout/ProtectedRoute';
import Home from './pages/Home';import Login from './pages/Login';import Signup from './pages/Signup';import VerifyOtp from './pages/VerifyOtp';
import ForgotPassword from './pages/ForgotPassword';import ResetPassword from './pages/ResetPassword';import Profile from './pages/Profile';import CreateProduct from './pages/CreateProduct';
export default function App(){return(<><Navbar/><main className="container"><Routes>
<Route path="/" element={<Home/>}/><Route path="/login" element={<Login/>}/><Route path="/signup" element={<Signup/>}/>
<Route path="/verify-otp" element={<VerifyOtp/>}/><Route path="/forgot-password" element={<ForgotPassword/>}/><Route path="/reset-password" element={<ResetPassword/>}/>
<Route path="/profile" element={<ProtectedRoute><Profile/></ProtectedRoute>}/>
<Route path="/admin/products/new" element={<ProtectedRoute adminOnly><CreateProduct/></ProtectedRoute>}/>
<Route path="*" element={<Navigate to="/"/>}/></Routes></main></>)}