import React, { useState, version } from 'react';
import { Modal, Button } from 'react-bootstrap';

export default function StepMeasurements({ measurements, onChange, onNext, onPrev }){
    
    const [selectImperial, setSelectedImperial] = useState(measurements.type);
    const [current, setCurrent] = useState(measurements.walls);
    const [otherWalls, setOtherWalls] = useState(measurements.otherWall);
    const [measurmentModel, setMeasurmentModel] = useState(false);
    const [cornerModel, setCornerModel] = useState(false);
    
    const handleCloseMeasurementModal = () => setMeasurmentModel(false); 
    const handelToShowMeasurmentModel = () => setMeasurmentModel(true); 

    const handleCloseCornerModal = () => setCornerModel(false); 
    const handelToShowCornerModel = () => setCornerModel(true); 

    const handleImperial = (v) => {

        setSelectedImperial(v);
        onChange({ type: v, otherWall: otherWalls, walls: current });
        
    }
    const handleWall = (e) =>{
        const { name, value } = e.target;

        setCurrent({...current, [name]:value});
        onChange({ type: selectImperial, otherWall: otherWalls, walls: {...current, [name]:value} });
    }

    const handleCornerTogle = () =>{
        let hasCorner = current.hasCorner;

        hasCorner === true ? hasCorner = false : hasCorner = true;

        setCurrent({...current, hasCorner: hasCorner});
        onChange({ type: selectImperial, otherWall: otherWalls, walls: {...current, hasCorner:hasCorner} });
    }
    
    const addDoors = () => {
        const newDoor = { width: '', height: '' }; 
        setCurrent({...current, doors: [...current.doors, newDoor]});
        onChange({ type: selectImperial, otherWall: otherWalls, walls: {...current, doors: [...current.doors, newDoor]} });
    }

    const handleDoorsInput = (index, e) => {
        const { name, value } = e.target;

        const newDoors = [...current.doors];
        newDoors[index][name] = value;

        setCurrent({...current, doors: newDoors});
        onChange({ type: selectImperial, otherWall: otherWalls, walls: {...current, doors: newDoors} });
    }
    
    const handleRemoveDoor = (index) => {
        const newDoors = [...current.doors];
        newDoors.splice(index, 1);
        setCurrent({...current, doors: newDoors});
        onChange({ type: selectImperial, otherWall: otherWalls, walls: {...current, doors: newDoors} });
    }
    const addWindow = () =>{
        const newWindow = { width: '', height: '' };
        setCurrent({...current, windows: [...current.windows, newWindow]});
        onChange({ type: selectImperial, otherWall: otherWalls, walls: {...current, windows: [...current.windows, newWindow]} });
    }

    const handleWindowInput = (index, e) =>{
        const { name, value } = e.target;

        const newWindow = [...current.windows];
        newWindow[index][name] = value;

        setCurrent({...current, windows: newWindow});
        onChange({ type: selectImperial, otherWall: otherWalls, walls: {...current, windows: newWindow} });
    }

    const handleRemoveWindow = (index) =>{
        const newWindow = [...current.windows];
        newWindow.splice(index, 1);
        setCurrent({...current, windows: newWindow});
        onChange({ type: selectImperial, otherWall: otherWalls, walls: {...current, windows: newWindow} });
    }
    
    const addWall = () => {
        setOtherWalls([...otherWalls, current]);
        onChange({ type: selectImperial, otherWall: [...otherWalls, current], walls: { length: '', height: '', hasCorner: false, corners: 0, doors: [], windows: [] } });

        setCurrent({ length: '', height: '', hasCorner: false, corners: 0, doors: [], windows: [] });
       
    };

    const resetMeasurement = () => {
        setCurrent({ length: '', height: '', hasCorner: false, corners: 0, doors: [], windows: [] });
        setSelectedImperial('ft');
        setOtherWalls([]);
        onChange({ type: 'ft', otherWall: [], walls: { length: '', height: '', hasCorner: false, corners: 0, doors: [], windows: [] } });
    }

    const canProceed = current.length && current.height;
    const canNext = otherWalls.length > 0 || canProceed;

    return (
        <fieldset>
            <div className="form-box">
                <h3 className="fieldset-heading">Enter Measurements
                    <div className="questionbtn-add">
                        <button type="button" onClick={resetMeasurement} id="reset_measurment" className="resetbtn">
                        <img src="../public/assets/images/reset.svg" className="img-fluid" alt="" />
                        </button>
                        <button 
                        type="button" 
                        className="resetbtn questionbtn" 
                        onClick={handelToShowMeasurmentModel}
                        >
                            <img src="../public/assets/images/question.svg" className="img-fluid" alt="" />
                        </button>
                    </div>
                </h3>
            </div>

            
                
            <div className="form-design">
                <div className="row">
                    <div className="col-md-12">
                        <div className="form-group">
                            <div className="selectoption">
                            <div className="nav-link">        
                                <span><img src="assets/images/ruler.svg" className="img-fluid" alt="" /></span>
                                <select 
                                value={selectImperial} 
                                onChange={e => handleImperial(e.target.value)}
                                className="form-select">
                                    <option value="ft">Imperial (ft)</option>
                                    <option value="m">Metric (m)</option>
                                </select>
                            </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

       
            <div className="form-design">
                <div className="row">
                <div className="col-md-6">
                    <div className="form-group">
                    <label className="form-label">Wall Length</label>
                    <input
                        type="number" className="form-control" placeholder='Length'
                        name="length"
                        value={current.length}
                        onChange={handleWall}
                    />    
                    </div>
                </div>
                <div className="col-md-6">
                    <div className="form-group">
                    <label className="form-label">Wall Height</label>
                    <input
                        type="number" className="form-control" placeholder='Height'
                        name="height"
                        value={current.height}
                        onChange={handleWall}
                    />
                    </div>
                </div>
                </div>
            </div>
           
            <h3 className="fieldset-heading subheading">
                <div>CORNERS
                <button type="button" 
                onClick={handleCornerTogle} 
                className={!current.hasCorner ? "resetbtn addbtn addcornerbtn" : "resetbtn addbtn removecornerbtn"}>
                    <img className="addremovecornersrc img-fluid" 
                    src={!current.hasCorner ? '../public/assets/images/plus.svg' : '../public/assets/images/minus.svg'} alt="" />
                </button>
                </div>
                <button type="button" className="resetbtn questionbtn" 
                onClick={handelToShowCornerModel}
                >
                            <img src="../public/assets/images/question.svg" className="img-fluid" alt="" />
                    </button>
            </h3>
            {current.hasCorner &&(
                <div className="form-design" id="length-corner">
                    <div className="row">
                        <div className="col-md-12">
                        <div className="form-group">
                        <label className="form-label">Corner Wall Vertical Height</label>
                        <input 
                        type="number" 
                        className="form-control measurment-field"
                        name="corners" 
                        placeholder="corner"
                        value={current.corners}
                        onChange={handleWall}
                        />
                        </div>
                        </div>
                    </div>
                </div>
            )}
            
           <h3 className="fieldset-heading subheading">
                <div>Doors
                <button type="button" 
                onClick={addDoors} 
                className="resetbtn addbtn">
                    <img className="addremovecornersrc img-fluid" src="../public/assets/images/plus.svg" alt="" />
                </button>
                </div>
            </h3>
            <div className="form-design">
                {current.doors && current.doors.map((door, index) => {
                    return(
                    <div className="row" key={index} >
                    <div className="col-md-6">
                        <div className="form-group">
                        <label className="form-label">Width</label>
                            <input 
                            type="number" 
                            className="form-control measurment-field" 
                            placeholder="Width" 
                            name="width"
                            value={door.width}
                            onChange={(e) => handleDoorsInput(index, e)}
                            />
                        </div>
                    </div>
                    <div className="col-md-6">
                        <div className="form-group">
                        <label className="form-label">Height</label>
                        <div className="delete-row">
                            <input 
                            type="number" 
                            className="form-control measurment-field" 
                            placeholder="Height" 
                            name="height"
                            value={door.height}
                            onChange={(e) => handleDoorsInput(index, e)}
                            />
                            <button type="button" 
                            onClick={() => handleRemoveDoor(index)} 
                            className="resetbtn deletebtn" id="adddoor"><img src="../public/assets/images/delete.svg" className="img-fluid" alt="" /></button>
                        </div>
                        </div>
                    </div>
                    
                    </div>
                    );
                })}
            </div>
            <h3 className="fieldset-heading subheading">
                <div>Windows
                <button type="button" onClick={addWindow} className="resetbtn addbtn">
                    <img className="addremovecornersrc img-fluid" src="../public/assets/images/plus.svg" alt="" />
                </button>
                </div>
            </h3>
            <div className="form-design">
                {current.windows && current.windows.map((win, index) => {
                    return(
                        <div className="row" key={index} >
                            <div className="col-md-6">
                                <div className="form-group">
                                    <label className="form-label">Width</label>
                                    <input 
                                    type="number" 
                                    className="form-control measurment-field" 
                                    placeholder="Width"
                                    name='width' 
                                    value={win.width}
                                    onChange={(e) => handleWindowInput(index, e)}
                                    />
                                </div>
                            </div>
                            <div className="col-md-6">
                                <div className="form-group">
                                    <label className="form-label">Height</label>
                                    <div className="delete-row">
                                    <input 
                                    type="number" 
                                    className="form-control measurment-field" 
                                    placeholder="Height" 
                                    name='height'
                                    value={win.height}
                                    onChange={(e) => handleWindowInput(index, e)}
                                    />
                                    <button type="button" onClick={() => handleRemoveWindow(index)} className="resetbtn deletebtn" id="addwindow"><img src="../public/assets/images/delete.svg" className="img-fluid" alt="" /></button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>

        <div className="another-wall-data">
        {otherWalls.length > 0 && (
          <h3 className="subheading">Added Walls</h3>
        )}
        
        
        {otherWalls.map((w, i) => (
          <div key={i} className="row">
          <div className="col-md-6">
            <h6>Wall {i + 1}</h6>
            <h6>
              <p>{w.length} <span className="imperial-text">{selectImperial}</span> X {w.height} <span className="imperial-text">{selectImperial}</span></p>
            </h6>
            <h6>Corner Wall Vertical Height</h6>
            <h6>
              <p>{w.corners}</p>
            </h6>
          </div>
          <div className="col-md-6">
          <p>{w.doors.length} doors, {w.windows.length} windows</p>
          </div>
        </div>
          
        ))}
      </div>       
              
        <Modal className="modaldesign" show={measurmentModel} onHide={handleCloseMeasurementModal}>
                <Modal.Header closeButton>
                  <h4 className="modal-title">How to Measure</h4>
                </Modal.Header>
                <Modal.Body>
                  <div className="measure-design">
                  <p>Measure in feet (or meters) and round up to the nearest foot (or meter).</p>
                  <div className="measurediv">
                  <h4>Wall Measurements</h4>
                  <ul>
                    <li>For every wall you want to cover:</li>
                    <li><strong>Step 1:</strong> Measure the width of wall from left to right, from one end to the other.</li>
                    <li><strong>Step 2:</strong> Measure the height of the wall, from the floor to the top of the wall.</li>
                  </ul>
                  <p className="pin"><img src="../public/assets/images/pin.svg" className="img-fluid pinimg" alt="" />Tip: If the wall is not a perfect rectangle (e.g. has a sloped ceiling), measure the highest and lowest points and we'll help you adjust.</p>
                  </div>
                  <div className="measurediv">
                  <h4>Door Measurements</h4>
                  <ul>
                    <li>If the wall has doors, we'll subtract them automatically for you.</li>
                    <li><strong>Step 1:</strong> Measure the Width of the door opening (not including the frame).</li>
                    <li><strong>Step 2:</strong> Measure the Height from the floor to the top of the door opening.</li>
                  </ul>
                  <p className="pin"><img src="../public/assets/images/pin.svg" className="img-fluid pinimg" alt="" />Tip: If there's more than one door, repeat and enter all measurements.</p>
                  </div>
                  <div className="measurediv">
                  <h4>Window Measurements</h4>
                  <ul>
                    <li>If the wall has windows, we’ll subtract them automatically for you.</li>
                    <li><strong>Step 1:</strong> Measure the window width from one side of the window opening to the other.</li>
                    <li><strong>Step 2:</strong> Measure the window height (including frame) from the bottom to the top of the window opening.</li>
                  </ul>
                  <p className="pin"><img src="../public/assets/images/pin.svg" className="img-fluid pinimg" alt="" />Tip: If there's more than one window, repeat and enter all measurements.</p>
                  </div>
                </div>
                </Modal.Body>
              </Modal>
        
              <Modal className='modaldesign' show={cornerModel} onHide={handleCloseCornerModal}>
                <Modal.Header closeButton>
                  <h4 className="modal-title">Measuring for Corners</h4>
                </Modal.Header>
                <Modal.Body>
                  <div className="measure-design">
                  <p>Corner stone is calculated in lineal feet (or meters), not square footage.</p>
                  <p>To measure, simply record the height of each wall or section where corner pieces will be installed. If you have multiple corners 
                  on one wall, add the heights together.</p>
                  <p>Don’t worry about the width or how the corners wrap — we’ll handle that part. Just focus on the vertical measurement.</p>
                </div>
                </Modal.Body>
                
              </Modal>
            
            
        <button disabled={!canNext} onClick={onNext} className="next action-button">Next</button>

        <button 
        disabled={!canProceed} 
        onClick={addWall} 
        className="action-button add-another">Add Wall</button>

        <button onClick={onPrev} className="previous action-button-previous">Previous</button>

        </fieldset>
    );
}