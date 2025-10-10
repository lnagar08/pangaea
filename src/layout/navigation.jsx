function Header(){
    return(
        <header className="header-sec"> 
            <nav className="navbar navbar-expand-lg bg-dark navbar-dark">
                <div className="container">
                <a className="navbar-brand" href="https://www.pangaeanaturalstone.com/"><img src="../assets/images/logo.png" className="img-fluid" alt="" /></a>
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#collapsibleNavbar">
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="collapsibleNavbar">        
                    <ul className="navbar-nav ms-auto">
                    
                    <li className="nav-item">
                        
                        <a className="nav-link" href="/admin">Admin Panel</a>
                    
                    </li>
                                    
                        
                    </ul>
                    
                
                </div>
                </div>
            </nav>
        </header>
    );
}

export default Header