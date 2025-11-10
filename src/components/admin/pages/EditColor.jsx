import Header from "../template/Header";
import Sidebar from "../template/Sidebar";
import Footer from "../template/Footer";
import { useEffect, useState } from "react";
//import 'file-upload-with-preview/dist/style.css';
//import { FileUploadWithPreview } from "file-upload-with-preview";
//import { Link } from "react-router-dom";
import { Alert } from "react-bootstrap";
import ColorsDataServices from "../service/color.service";
import { useNavigate } from "react-router-dom";
import { useParams } from "react-router-dom";

export default function EditColor(){
    const [isCollaps, setIsCollaps] = useState(false);
    //const [title, setTitle] = useState({name:''});
    const [formData, setFormData] = useState({color_name:'', colorFile: ''});
    const [file, setFile] = useState(null);
    const [message, setMessage] = useState('');
    const [showError, setShowError] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);
        
    const toggleSidebar = () =>{
        setIsCollaps(!isCollaps);
    }

    const { colorId } = useParams();

    const navigate = useNavigate();
    useEffect(() => {
        //const options = {
        //    accept:"image/*"
        //}
        //var firstUpload = new FileUploadWithPreview('colorImage');
        
        //console.log(firstUpload);
        ColorsDataServices.get(colorId)
        .then((res) => {
            setFormData({ ...formData, ['color_name']: res.data.name });
            setFile(res.data.file);
        }).catch(e => {

        })
    }, []);
    const handleTitle = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    }
    const handleFile = (e) => {
        const file = e.target.files[0]; 
        
        setFormData({ ...formData, ['colorFile']: file });
        setFile(file);
    }
    const handleAddColor = (e) => {
        e.preventDefault();
        
        ColorsDataServices.update(colorId, formData)
        .then((res) => {
            //console.log(res);
            setMessage(res.data.message);
            setShowSuccess(true);
        }).catch(e => {
            setMessage(e.message);
            setShowError(true);
        });
        e.target.reset();
    }
    const handleCloseError = () => setShowError(false);
    const handleCloseSuccess = () => setShowSuccess(false);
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
                                        <h3>Color Management</h3>
                                    </div>
                                </div>
                                <div className="col-md-5  searchable-container" style={{textAlign:"right"}}>
                                    
                                </div>
                            </div>
                       
                        <div className="row layout-top-spacing">
                            <div id="flHorizontalForm" className="col-lg-12 layout-spacing">
                            <div className="statbox widget box box-shadow">
                                
                                <div className="widget-content widget-content-area">
                                    <div className="form-design">
                                       {showError  && (
                                            <Alert variant="danger" onClose={handleCloseError} dismissible>
                                                {message}
                                            </Alert>
                                        )}
                                        {showSuccess  && (
                                            <Alert variant="success" onClose={handleCloseSuccess} dismissible>
                                                {message}
                                            </Alert>
                                        )}
                                      <form id="color_form" onSubmit={handleAddColor} encType="multipart/form-data" >
                                        <div className="form-row">
                                            <div className="form-group col-md-6">
                                                <label htmlFor="inputEmail4">Name</label>
                                                <input 
                                                value={formData.color_name}
                                                onChange={handleTitle} 
                                                type="text" 
                                                name="color_name" 
                                                className="form-control" 
                                                id="inputEmail4" 
                                                placeholder="Color Name" required />
                                            </div>
                                            <div className="form-group col-md-6">
                                                {/* <div className="custom-file-container" data-upload-id="colorImage">
                                                   
                                                </div> */}
                                                <input 
                                                
                                                type="file" 
                                                accept="image/jpg, image/png" 
                                                name="colorFile"
                                                onChange={handleFile}
                                                />

                                                {file &&(
                                                    <img src={file} style={{width:"100px"}} />
                                                )}
                                            </div>
                                        </div>
                                        
                                        <div className="form-group row">
                                            <div className="col-sm-10">
                                                <button type="submit" className="btn btn-primary mt-3">Submit</button>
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