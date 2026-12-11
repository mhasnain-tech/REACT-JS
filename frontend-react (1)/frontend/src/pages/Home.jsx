import {Link} from 'react-router-dom';import {useAuth} from '../context/AuthContext';
export default function Home(){const {user,isAdmin}=useAuth();return(<section className="hero"><h1>Welcome{user?`, ${user.username}`:''} 👋</h1>
<p className="muted">Secure auth with email OTP, profile management and product admin tools.</p>
<div className="row">{!user&&<Link className="btn btn-primary" to="/signup">Get started</Link>}{isAdmin&&<Link className="btn btn-primary" to="/admin/products/new">Add product</Link>}</div></section>)}