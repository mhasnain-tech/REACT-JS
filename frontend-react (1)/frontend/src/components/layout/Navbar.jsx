import {Link,NavLink,useNavigate} from 'react-router-dom';import {useAuth} from '../../context/AuthContext';import Button from '../ui/Button';
export default function Navbar(){const {user,logout,isAdmin}=useAuth();const nav=useNavigate();
return(<header className="nav"><div className="nav-in"><Link to="/" className="brand">🛍️ Shop</Link><nav className="nav-links">
<NavLink to="/">Home</NavLink>{isAdmin&&<NavLink to="/admin/products/new">Add Product</NavLink>}
{user?(<><NavLink to="/profile">{user.username}</NavLink><Button variant="ghost" onClick={()=>{logout();nav('/login')}}>Logout</Button></>):
(<><NavLink to="/login">Login</NavLink><Link to="/signup" className="btn btn-primary">Sign up</Link></>)}</nav></div></header>)}