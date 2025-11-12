
import AuthAdminService from '../../services/auth.service';

import { useAuth } from './provider/authProvider';
import { useNavigate, Link } from 'react-router-dom';
import { useState } from 'react';
import { Alert } from 'react-bootstrap';

export default function Admin(){
    const [formData, setFormData] = useState({ email: '', password: '' });
    const [message, setMessage] = useState('');
    const [showError, setShowError] = useState(false);

    const { token, setToken } = useAuth();
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleLogin = async(e)=>{
        e.preventDefault();
        AuthAdminService.auth(formData)
        .then(res => {
            setToken(res.data.token);
            navigate("/admin/manage_colors", { replace: true });
        }).catch(e => {
            setMessage(e.response.data.error || 'An error occurred');
            setShowError(true);
        });
        
    }
    const handleCloseError = () => setShowError(false);
    return (
        <div className='adminbg' style={{display:"flow-root"}}>
        <div className="adminlogin">
            <div className="adminlogo">
                <Link to="/"><img src="./assets/images/logo.png" className="img-fluid" alt="" /></Link>
            </div>
            <div className="adminbg-w">
            
            <h1>Admin Login</h1>
            <div className="form-design">
               {showError  && (
                <Alert variant="danger" onClose={handleCloseError} dismissible>
                    {message}
                </Alert>
               )}
            <form id="login_form" onSubmit={handleLogin}>
                <div className="form-group">
                <label htmlFor='email' className="form-label">Email Address</label>
                <input 
                type="email" 
                name="email" 
                className="form-control" 
                id="email" 
                placeholder="Email Address" 
                required 
                value={formData.email} 
                onChange={handleChange}
                />
                </div>
                <div className="form-group">
                <label htmlFor='pass' className="form-label">Password</label>
                <input 
                type="password" 
                name="password" 
                className="form-control" 
                id="pass" 
                placeholder="Password" 
                required 
                value={formData.password} 
                onChange={handleChange}
                />           
                </div>
                <div className="login-btn">
                <button type="submit" className="btn btn-info w-100">Sign in</button>
                </div>
            </form>
            <h5 className="backto"><Link to={"/"}>Back to Calculator</Link></h5>
            
            </div>
            </div>


        </div>
        </div>
    );
}