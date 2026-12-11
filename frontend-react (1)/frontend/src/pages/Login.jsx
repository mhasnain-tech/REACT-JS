import {Link,useNavigate} from 'react-router-dom';
import AuthLayout from '../components/layout/AuthLayout';import Input from '../components/ui/Input';import Button from '../components/ui/Button';import Alert from '../components/ui/Alert';
import useForm from '../hooks/useForm';import {useAuth} from '../context/AuthContext';
export default function Login(){const nav=useNavigate();const {login,logout}=useAuth();
const {values,onChange,onSubmit,error,loading}=useForm({email:'',password:''},async v=>{
 const u=await login({email:v.email.trim().toLowerCase(),password:v.password});
 if(u&&!u.isEmailVerified){logout();nav('/verify-otp?email='+encodeURIComponent(v.email));return}
 nav('/')});
return(<AuthLayout title="Welcome back" subtitle="Login to your account" footer={<>No account? <Link to="/signup" className="link">Sign up</Link></>}>
<form onSubmit={onSubmit}><Alert>{error}</Alert><Input label="Email" name="email" type="email" value={values.email} onChange={onChange} required/>
<Input label="Password" name="password" type="password" value={values.password} onChange={onChange} required/>
<Button type="submit" loading={loading}>Login</Button><Link to="/forgot-password" className="link">Forgot password?</Link></form></AuthLayout>)}