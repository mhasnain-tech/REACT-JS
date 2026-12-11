import {useState} from 'react';import {errMsg} from '../api/client';
export default function useForm(initial,submitFn){const [values,setValues]=useState(initial);const [error,setError]=useState('');const [success,setSuccess]=useState('');const [loading,setLoading]=useState(false);
const onChange=e=>setValues(v=>({...v,[e.target.name]:e.target.value}));
const onSubmit=async e=>{e.preventDefault();setError('');setSuccess('');setLoading(true);try{const msg=await submitFn(values);if(typeof msg==='string')setSuccess(msg)}catch(err){setError(errMsg(err))}finally{setLoading(false)}};
return {values,setValues,onChange,onSubmit,error,success,loading}}