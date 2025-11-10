import Footer from "../template/Footer";
import Header from "../template/Header";
import Sidebar from "../template/Sidebar";
import '../css/table.css';
import ConfirmationModal from "../ConfirmationModal";
import { useState, useEffect } from "react";
import patternService from "../service/pattern.service";
import { Link } from "react-router-dom";

export default function Patterns(){
    const [isCollaps, setIsCollaps] = useState(false);
    const [patterns, setPatterns] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [itemToDelete, setItemToDelete] = useState(null);

    const toggleSidebar = () =>{
        setIsCollaps(!isCollaps);
    }

    useEffect(() =>{
        patternService.getAll()
        .then(res =>{
            setPatterns(res.data);
        }).catch(e =>{
            alert(e.message);
        });
    }, []);

    const handleDelete = (id) => {
        setItemToDelete(id);
        setShowModal(true);
    }

    const handleConfirmDelete = () => {
        patternService.delete(itemToDelete)
        .then((res) => {
            setPatterns(prevItems => prevItems.filter(item => item.id !== itemToDelete));
        }).catch(e =>{
            alert(e.message);
        });
        setShowModal(false);
        setItemToDelete(null);
  };

  const handleCancelDelete = () => {
    setShowModal(false);
    setItemToDelete(null);
  };
    return (
        <>
        <Header isToggleSidebar={toggleSidebar} />
        <div className={`main-container ${isCollaps?'sidebar-closed sbar-open':''}`} id="container">
            <Sidebar />
            <div id="content" className="main-content">
                <div className="layout-px-spacing">
                    <div className="page-header row">
                        <div className="col-md-7">
                            <div className="page-title">
                                <h3>Pattern Managements</h3>
                            </div>
                        </div>
                        <div className="col-md-5  searchable-container" style={{textAlign:"right"}}>
                            <Link to={"/admin/manage_patterns/add"} className="btn btn-info">
                                <svg id="btn-add-contact" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-plus"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                            </Link>
                        </div>
                    </div>
               
                <div className="row layout-top-spacing">
                    <div id="tableProgress" className="col-lg-12 col-12 layout-spacing">
                        <div className="statbox widget box box-shadow">
                            <div className="widget-content widget-content-area">
                                <div className="table-responsive">
                                    <table className="table table-bordered">
                                        <thead>
                                            <tr>
                                                <th>#</th>
                                                <th>Name</th>
                                                <th>Image</th>
                                                <th style={{minWidth:"150px", width:"150px"}} >Action</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {patterns.map((item, index) => (
                                                <tr key={index}>
                                                    <td>{item.id}</td>
                                                    <td>{item.name}</td>
                                                    <td><img style={{width:"70px"}} src={`../${item.file}`} /></td>
                                                    <td>
                                                        <ul className="table-controls">
                                                            <li><Link to={`/admin/manage_patterns/edit/${item.id}`} data-toggle="tooltip" data-placement="top" title="Edit"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-edit-2"><path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"></path></svg></Link></li>
                                                            <li><Link onClick={() => handleDelete(item.id)} to={"#"} data-toggle="tooltip" data-placement="top" title="Delete"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-trash-2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg></Link></li>
                                                        </ul>
                                                    </td>
                                                </tr>
                                            ))}
                                            
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                 </div>
                <Footer />
            </div>
            
        </div>
        <ConfirmationModal
        show={showModal}
        message="Are you sure you want to delete this item?"
        onConfirm={handleConfirmDelete}
        onCancel={handleCancelDelete}
      />
        </>
    );
}