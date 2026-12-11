import {Link,useNavigate} from 'react-router-dom';
import AuthLayout from '../components/layout/AuthLayout';import Input from '../components/ui/Input';import Button from '../components/ui/Button';import Alert from '../components/ui/Alert';
import useForm from '../hooks/useForm';import {authApi} from '../api/services';
export default function Signup(){const nav=useNavigate();
const {values,onChange,onSubmit,error,loading}=useForm({username:'',email:'',password:'',confirm:''},async v=>{
 if(v.username.trim().length<3)throw new Error('Username must be at least 3 characters');
 if(v.password.length<6)throw new Error('Password must be at least 6 characters');
 if(v.password!==v.confirm)throw new Error('Passwords do not match');
 const email=v.email.trim().toLowerCase();
 await authApi.signup({username:v.username.trim(),email,password:v.password});
 nav('/verify-otp?email='+encodeURIComponent(email))});
return(<AuthLayout title="Create account" subtitle="We will email you a 4-character OTP" footer={<>Already registered? <Link to="/login" className="link">Login</Link></>}>
<form onSubmit={onSubmit}><Alert>{error}</Alert><Input label="Username" name="username" value={values.username} onChange={onChange} required/>
<Input label="Email" name="email" type="email" value={values.email} onChange={onChange} required/>
<Input label="Password" name="password" type="password" value={values.password} onChange={onChange} required/>
<Input label="Confirm password" name="confirm" type="password" value={values.confirm} onChange={onChange} required/>
<Button type="submit" loading={loading}>Sign up</Button></form></AuthLayout>)}