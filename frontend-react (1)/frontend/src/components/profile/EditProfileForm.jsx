import useForm from '../../hooks/useForm';import Input from '../ui/Input';import Button from '../ui/Button';import Alert from '../ui/Alert';import {userApi} from '../../api/services';
export default function EditProfileForm({user,onDone}){
const {values,onChange,onSubmit,error,loading}=useForm({username:user.username,age:user.age||'',password:''},async v=>{
 if(v.password.length<6)throw new Error('Enter your password (min 6 chars) to save changes');
 const body={username:v.username.trim(),password:v.password};if(v.age)body.age=Number(v.age);
 await userApi.update(body);await onDone()});
return(<form onSubmit={onSubmit} className="edit"><Alert>{error}</Alert><Input label="Username" name="username" value={values.username} onChange={onChange} required/>
<Input label="Age" name="age" type="number" min="1" value={values.age} onChange={onChange}/>
<Input label="Password (required to save)" name="password" type="password" value={values.password} onChange={onChange} required/>
<Button type="submit" loading={loading}>Save changes</Button></form>)}