import {useState} from 'react';import {useNavigate} from 'react-router-dom';import {useAuth} from '../context/AuthContext';import {userApi} from '../api/services';import {errMsg} from '../api/client';
import Button from '../components/ui/Button';import Alert from '../components/ui/Alert';import EditProfileForm from '../components/profile/EditProfileForm';
export default function Profile(){const {user,logout,reload}=useAuth();const nav=useNavigate();const [edit,setEdit]=useState(false);const [err,setErr]=useState('');
const del=async()=>{if(!confirm('Delete your account permanently?'))return;try{await userApi.remove();logout();nav('/signup')}catch(e){setErr(errMsg(e))}};
return(<div className="card profile"><div className="avatar">{user.username[0].toUpperCase()}</div><h2>{user.username}</h2><p className="muted">{user.email}{user.age?` · ${user.age} yrs`:''}</p>
<div className="row"><span className="badge">{user.role}</span><span className={`badge ${user.isEmailVerified?'ok':'warn'}`}>{user.isEmailVerified?'Verified':'Not verified'}</span></div>
<Alert>{err}</Alert>
{edit?<EditProfileForm user={user} onDone={async()=>{await reload();setEdit(false)}}/>:<div className="row"><Button variant="primary" onClick={()=>setEdit(true)}>Edit profile</Button><Button variant="danger" onClick={del}>Delete account</Button></div>}</div>)}