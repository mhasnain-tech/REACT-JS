import {Link,useNavigate,useSearchParams} from 'react-router-dom';
import AuthLayout from '../components/layout/AuthLayout';import Input from '../components/ui/Input';import Button from '../components/ui/Button';import Alert from '../components/ui/Alert';
import useForm from '../hooks/useForm';import {authApi} from '../api/services';
export default function ResetPassword(){const nav=useNavigate();const [sp]=useSearchParams();
const {values,onChange,onSubmit,error,loading}=useForm({email:sp.get('email')||'',password:'',newPassword:'',confirmPassword:''},async v=>{
 if(v.newPassword.length<6)throw new Error('Password must be at least 6 characters');
 if(v.newPassword!==v.confirmPassword)throw new Error('Passwords do not match');
 await authApi.updatePassword(v);nav('/login')});
return(<AuthLayout title="Reset password" subtitle="Enter the OTP from your email and a new password" footer={<Link to="/login" className="link">Back to login</Link>}>
<form onSubmit={onSubmit}><Alert>{error}</Alert><Input label="Email" name="email" type="email" value={values.email} onChange={onChange} required/>
<Input label="OTP" name="password" className="otp" maxLength={6} value={values.password} onChange={onChange} required/>
<Input label="New password" name="newPassword" type="password" value={values.newPassword} onChange={onChange} required/>
<Input label="Confirm password" name="confirmPassword" type="password" value={values.confirmPassword} onChange={onChange} required/>
<Button type="submit" loading={loading}>Update password</Button></form></AuthLayout>)}