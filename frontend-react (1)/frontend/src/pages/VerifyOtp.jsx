import {Link,useNavigate,useSearchParams} from 'react-router-dom';import {useState} from 'react';
import AuthLayout from '../components/layout/AuthLayout';import Input from '../components/ui/Input';import Button from '../components/ui/Button';import Alert from '../components/ui/Alert';
import useForm from '../hooks/useForm';import useCooldown from '../hooks/useCooldown';import {authApi} from '../api/services';import {errMsg} from '../api/client';
export default function VerifyOtp(){const nav=useNavigate();const [sp]=useSearchParams();const {left,restart}=useCooldown(60);const [info,setInfo]=useState('');const [rerr,setRerr]=useState('');
const {values,onChange,onSubmit,error,loading}=useForm({email:sp.get('email')||'',otp:''},async v=>{await authApi.verifyOtp(v);nav('/login')});
const resend=async()=>{setRerr('');setInfo('');try{await authApi.resendOtp({email:values.email});setInfo('A new OTP has been sent');restart()}catch(e){setRerr(errMsg(e))}};
return(<AuthLayout title="Verify email" subtitle="Enter the OTP sent to your email" footer={<Link to="/login" className="link">Back to login</Link>}>
<form onSubmit={onSubmit}><Alert>{error||rerr}</Alert><Alert type="success">{info}</Alert>
<Input label="Email" name="email" type="email" value={values.email} onChange={onChange} required/>
<Input label="OTP" name="otp" maxLength={6} className="otp" autoComplete="one-time-code" value={values.otp} onChange={onChange} required/>
<Button type="submit" loading={loading}>Verify</Button>
<button type="button" className="link linkbtn" disabled={left>0||!values.email} onClick={resend}>{left>0?`Resend OTP in ${left}s`:'Resend OTP'}</button></form></AuthLayout>)}