import { Link } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "../provider/authProvider";
import { useNavigate } from "react-router-dom";

import "../css/structure.css";
import "../css/main.css";

export default function Header(props){
    const [isOpen, setIsOpen] = useState(false);
    
    const { setToken } = useAuth();
    const navigate = useNavigate();

    const toggleDropdown = () => {
        setIsOpen(!isOpen);
    };

    
    const handleLogout = () => {
        setToken();
        navigate("/admin", { replace: true });
    };

    return (
        <div className="header-container fixed-top">
            <header className="header navbar navbar-expand-sm">
                <ul className="navbar-item flex-row">
                    <li className="nav-item theme-logo" style={{marginLeft:"0px"}}>
                        <Link to={"/"}>
                        <img src="/assets/images/logo.png" className="navbar-logo" alt="logo" style={{width: "240px", height:"auto"}} />
                        </Link>
                    </li>
                </ul>

                <a href="#" onClick={props.isToggleSidebar} className="sidebarCollapse" data-placement="bottom"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-list"><line x1="8" y1="6" x2="21" y2="6"></line><line x1="8" y1="12" x2="21" y2="12"></line><line x1="8" y1="18" x2="21" y2="18"></line><line x1="3" y1="6" x2="3" y2="6"></line><line x1="3" y1="12" x2="3" y2="12"></line><line x1="3" y1="18" x2="3" y2="18"></line></svg></a>

                <ul className="navbar-item flex-row search-ul">
                    
                </ul>
                
                <ul className="navbar-item flex-row navbar-dropdown">
                    
                    <li className={`nav-item dropdown user-profile-dropdown  order-lg-0 order-1 ${isOpen?'show':''}`}>
                        <Link href="#" onClick={toggleDropdown} className="nav-link dropdown-toggle user" id="userProfileDropdown" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                            <img src="/assets/images/admin-avatar.png" alt="admin-profile" className="img-fluid" />
                        </Link>
                        
                        <div className={`dropdown-menu position-absolute animated fadeInUp ${isOpen?'show':''}`} aria-labelledby="userProfileDropdown">
                            <div className="user-profile-section">
                                <div className="media mx-auto">
                                    <img src="/assets/images/admin-avatar.png" className="img-fluid mr-2" alt="avatar" />
                                    <div className="media-body">
                                        <h5>Admin</h5>
                                        <p>Administration</p>
                                    </div>
                                </div>
                            </div>
                            <div className="dropdown-item">
                                <Link to={"/admin/change_password"}>
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-user"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg> <span>Change Password</span>
                                </Link>
                            </div>
                            
                            <div className="dropdown-item">
                                <Link onClick={handleLogout}>
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-log-out"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg> <span>Log Out</span>
                                </Link>
                            </div>
                        </div>
                        
                    </li>
                </ul>
                
            </header>
        </div>
    );
}