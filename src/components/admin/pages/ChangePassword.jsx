import Header from "../template/Header";
import Sidebar from "../template/Sidebar";
import Footer from "../template/Footer";
import { useState } from "react";
import { Alert } from "react-bootstrap";
import "../css/account.css";
import { useAuth } from "../provider/authProvider";

export default function ChangePassword(){
    const [isCollaps, setIsCollaps] = useState(false);
    const [formData, setFormData] = useState({oldpass:'', newpass: '', confpassword: ''});
    
    const [message, setMessage] = useState('');
    const [showError, setShowError] = useState(false);
    const { token } = useAuth();
    const toggleSidebar = () =>{
        setIsCollaps(!isCollaps);
    }
    
    const handleChangePassword = (e) =>{
        setFormData({ ...formData, [e.target.name]: e.target.value });
    }

    const handleForm = async (e) => {
        e.preventDefault();
        
        if(formData.newpass !== formData.confpassword) {
            setMessage('New password and Confirm password do not match.');
            setShowError(true);
            return;
        }
        
        try{

            const response = await fetch('/api/admin/change_password', {
                method: 'POST',
                headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}` 
                },
                body: formData,
            });

        }catch(error){
            setMessage(error.message);
            setShowError(true);
        }
    }
    const handleCloseError = () => setShowError(false);
    return (
        <>
<Header isToggleSidebar={toggleSidebar} />
<div className={`main-container ${isCollaps?'sidebar-closed sbar-open':''}`} id="container">
    <Sidebar />
    <div id="content" className="main-content">
        <div className="layout-px-spacing">
        <div className="page-header">
            <div className="page-title">
                <h3>Change Password</h3>
            </div>
        </div>
    <div className="account-settings-container layout-top-spacing">
        <div className="account-content">
            <div className="scrollspy-example" data-spy="scroll" data-target="#account-settings-scroll" data-offset="-100">
                <div className="row">
                    <div className="col-xl-12 col-lg-12 col-md-12 layout-spacing">
                        {showError  && (
                            <Alert variant="danger" onClose={handleCloseError} dismissible>
                                {message}
                            </Alert>
                        )}
                        <form id="contact" onSubmit={handleForm} className="section contact" method="post">
                            <div className="info">
                                <div className="row">
                                    <div className="col-md-6">
                                        <div className="form-group">
                                            <label for="address">Old Password</label>
                                            <input
                                            value={formData.oldpass}
                                            onChange={handleChangePassword}
                                            type="password" className="form-control" id="oldpass" name="oldpass" placeholder="Old Password" required />
                                        </div>
                                    </div>
                                    <div className="col-md-6">
                                        <div className="form-group">
                                            <label for="location">New Password</label>
                                            <input 
                                            value={formData.newpass}
                                            onChange={handleChangePassword}
                                            type="password" className="form-control " id="newpass" name="newpass" placeholder="New Password" required />
                                        </div>
                                    </div>
                                    <div className="col-md-12">
                                        <div className="form-group">
                                            <label for="phone">Confirm Password</label>
                                            <input 
                                            value={formData.confpassword}
                                            onChange={handleChangePassword}
                                            type="password" className="form-control" id="confpassword" name="confpassword" placeholder="Confirm Password" required />
                                        </div>
                                    </div>
                                    <div className="col-md-12">
                                        <div className="form-group">
                                            <button id="multiple-messages" type="submit" class="btn btn-primary">Save Changes</button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>
<Footer />
    </div>
</div>

</>
            );
}