import Footer from "../template/Footer";
import Header from "../template/Header";
import Sidebar from "../template/Sidebar";

import { useState, useEffect } from "react";
import enquiriesService from "../service/enquiries.service";
import { useParams } from "react-router-dom";

export default function ViewEnquires(){
    const [isCollaps, setIsCollaps] = useState(false);
    const [enquiries, setEnquiries] = useState([]);

    const { enquirieid } = useParams();

    const toggleSidebar = () =>{
        setIsCollaps(!isCollaps);
    }

    useEffect(() =>{
        enquiriesService.get(enquirieid)
        .then(res =>{
            setEnquiries(res.data);
        }).catch(e =>{
            alert(e.message);
        });
    }, []);

  console.log(enquiries);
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
                                <h3>View Enquiry</h3>
                            </div>
                        </div>
                        <div className="col-md-5  searchable-container" style={{textAlign:"right"}}>
                        </div>
                    </div>
               
                <div className="row layout-top-spacing">
                    <div id="tableProgress" className="col-lg-12 col-12 layout-spacing">
                        <div className="statbox widget box box-shadow">
                            <div className="widget-content widget-content-area">
                                <div id="tableProgress" className="col-lg-12 col-12 layout-spacing">
                                
                                {enquiries.map((item, i) => (
                                    
                                <div className="statbox widget box box-shadow measurementview">
                                    <div className="widget-header">
                                        <h4>Wall { i + 1 }</h4>
                                    </div>
                                    <div className="widget-col">
                                    <div className="widget-content widget-content-area">
                                        <h3><label>Length:</label><span>{item.length}</span></h3>
                                        <h3><label>Height:</label><span>{item.height}</span></h3>
                                        <h3><label>Corner:</label><span>{item.corner}</span></h3>
                                    </div>
                                    </div>
                                     <div className="widget-col">
                                    {item.sizes && item.sizes.map((size, i) =>(
                                    <div className="widget-content widget-content-area">
                                        <h3><label>Size:</label><span>{size.label}</span></h3>
                                        <h3><label>Percentage:</label><span>{size.percentage}%</span></h3>
                                    </div>
                                    ))}
                                    </div>
                                    <div className="widget-col">
                                        {item.doors && item.doors.map((door, i) =>(
                                            <div className="widget-content widget-content-area">
                                                <h3 className="labelheading"><label>Door { i + 1 }</label></h3>
                                                <h3><label>Width:</label><span>{door.width}</span></h3>
                                                <h3><label>Height:</label><span>{door.height}</span></h3>
                                            </div>
                                        ))}
                                        
                                        {item.windows && item.windows.map((window, i) =>(
                                            <div className="widget-content widget-content-area">
                                                <h3 className="labelheading"><label>Window { i + 1 }</label></h3>
                                                <h3><label>Width:</label><span>{window.width}</span></h3>
                                                <h3><label>Height:</label><span>{window.height}</span></h3>
                                            </div>
                                        ))}
                                    
                                        
                                       
                                    </div>
                                </div>
                                ))}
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