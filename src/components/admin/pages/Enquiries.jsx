import Footer from "../template/Footer";
import Header from "../template/Header";
import Sidebar from "../template/Sidebar";
import '../css/table.css';

import { useState, useEffect } from "react";
import enquiriesService from "../service/enquiries.service";
import { Link } from "react-router-dom";

export default function Enquires(){
    const [isCollaps, setIsCollaps] = useState(false);
    const [enquiries, setEnquiries] = useState([]);
    const toggleSidebar = () =>{
        setIsCollaps(!isCollaps);
    }

    useEffect(() =>{
        enquiriesService.getAll()
        .then(res =>{
            setEnquiries(res.data);
        }).catch(e =>{
            alert(e.message);
        });
    }, []);

  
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
                                <h3>Enquiries Management</h3>
                            </div>
                        </div>
                        <div className="col-md-5  searchable-container" style={{textAlign:"right"}}>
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
                                                <th>Color</th>
                                                <th>Pattern</th>
                                                <th>Joint Type</th>
                                                <th>Crate</th>
                                                <th>Date</th>
                                                <th style={{minWidth:"150px", width:"150px"}} >Action</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {enquiries.map((item, index) => (
                                                <tr key={index}>
                                                    <td>{item.color_name}</td>
                                                    <td>{item.pattern_name}</td>
                                                    <td>{item.joint == 1 ? "NO JOINT" : '"1/2" JOINT'}</td>
                                                    <td>{item.crate}</td>
                                                    <td>{item.createdat}</td>
                                                    
                                                    <td>
                                                        <ul className="table-controls">
                                                            <li><Link to={`/admin/manage_enquiry/${item.id}`} data-toggle="tooltip" data-placement="top" title="Edit"><svg width="24px" height="24px" viewBox="0 0 1024 1024" className="icon" xmlns="http://www.w3.org/2000/svg"><path fill="#000000" d="M512 160c320 0 512 352 512 352S832 864 512 864 0 512 0 512s192-352 512-352zm0 64c-225.28 0-384.128 208.064-436.8 288 52.608 79.872 211.456 288 436.8 288 225.28 0 384.128-208.064 436.8-288-52.608-79.872-211.456-288-436.8-288zm0 64a224 224 0 110 448 224 224 0 010-448zm0 64a160.192 160.192 0 00-160 160c0 88.192 71.744 160 160 160s160-71.808 160-160-71.744-160-160-160z"></path></svg></Link></li>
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
        
        </>
    );
}