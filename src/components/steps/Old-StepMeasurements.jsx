import React, { useState } from 'react';
import { Modal, Button } from 'react-bootstrap';

export default function StepMeasurementsOld({ measurements, onChange, onNext, onPrev }) {
  const [walls, setWalls] = useState(measurements.walls || []);
  const [current, setCurrent] = useState({ length: '', height: '', corners: 0, doors: [], windows: [] });
  //const [doorElement, setDoorELement] = useState(false);
  const [doors, setDoors] = useState(measurements.doors);
  
  const [measurmentModel, setMeasurmentModel] = useState(false);
  const [cornerModel, setCornerModel] = useState(false);
  const [imperial, setImperial] = useState('ft');
  const [cornerElement, setCornerElement] = useState(false);
  const [windowElement, setWindowElement] = useState([]);

  const handleCloseMeasurementModal = () => setMeasurmentModel(false); 
  const handelToShowMeasurmentModel = () => setMeasurmentModel(true); 

  const handleCloseCornerModal = () => setCornerModel(false); 
  const handelToShowCornerModel = () => setCornerModel(true); 

  const handleCornerElement = () => {
    setCornerElement(!cornerElement);
  }

  const handleAddFields = () => {
    // Append a new door object to the existing array.
    //setDoorELement(true);
    setDoors([...doors, { width: '', height: '' }]);

  };
  const handleRemoveFields = (index) => {
    // Create a copy of the array and remove the item at the specified index.
    const newDoors = [...doors];
    newDoors.splice(index, 1);
    setDoors(newDoors);
  };
  const handleInputChange = (index, event) => {
    const { name, value } = event.target;
    // Create a new array and update the object at the specific index.
    const newDoors = [...doors];
    newDoors[index][name] = value;
    setDoors(newDoors);
    
  };

  const addWindowElement = () =>{
    const newWindowElement = windowElement.length + 1;
    setWindowElement([...windowElement, newWindowElement]);
  }
  const removeWindowElement = (windowRemove) =>{
    setWindowElement(windowElement.filter(window => window !== windowRemove));
  }

  const changeImperial = (e) => {
      setImperial(e.target.value);
  }
  
  const addWall = () => {
    
    setWalls([...walls, current]);
    onChange({ walls: [...walls, current] });
    setCurrent({ length: '', height: '', corners: 0, doors: [], windows: [] });

    if(doors.length > 0){
      setWalls(prevData =>
        prevData.map(walls =>
        [{...walls, doors:doors}]
        )
      );
    }
    //console.log(walls)
    
  };

  const canProceed = current.length && current.height;

  return (
    <fieldset>
      <div className="form-box">
        <h3 className="fieldset-heading">Enter Measurements
          <div className="questionbtn-add">
            <button type="button" id="reset_measurment" className="resetbtn">
              <img src="../public/assets/images/reset.svg" className="img-fluid" alt="" />
            </button>
            <button 
              type="button" 
              className="resetbtn questionbtn" 
              onClick={handelToShowMeasurmentModel}>
                <img src="../public/assets/images/question.svg" className="img-fluid" alt="" />
            </button>
          </div>
                          
        </h3>
        <div className="form-design">
          <div className="row">
              <div className="col-md-12">
                  <div className="form-group">
                    <div className="selectoption">
                      <div className="nav-link">        
                        <span><img src="assets/images/ruler.svg" className="img-fluid" alt="" /></span>
                        <select onChange={changeImperial} className="form-select" id="stone_range">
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
                type="number" className="form-control measurment-field"
                placeholder='Length'
                value={current.length}
                onChange={e => setCurrent(c => ({ ...c, length: e.target.value }))}
              />
            </div>
          </div>
          <div className="col-md-6">
            <div className="form-group">
              <label className="form-label">Wall Height</label>
              <input
                type="number" className="form-control measurment-field"
                placeholder='Height'
                value={current.height}
                onChange={e => setCurrent(c => ({ ...c, height: e.target.value }))}
              />
            </div>
          </div>
        </div>
      </div>

      <h3 className="fieldset-heading subheading">
        <div>CORNERS
          <button type="button" onClick={handleCornerElement} className={!cornerElement ? "resetbtn addbtn addcornerbtn" : "resetbtn addbtn removecornerbtn"}>
              <img className="addremovecornersrc img-fluid" src={!cornerElement ? '../public/assets/images/plus.svg' : '../public/assets/images/minus.svg'} alt="" />
          </button>
        </div>
        <button type="button" className="resetbtn questionbtn" onClick={handelToShowCornerModel}>
    				<img src="../public/assets/images/question.svg" className="img-fluid" alt="" />
    		</button>
      </h3>
      {cornerElement && (
        <div className="form-design" id="length-corner">
          <div className="row">
            <div className="col-md-12">
            <div className="form-group">
              <label className="form-label">Corner Wall Vertical Height</label>
              <input 
              type="number" 
              className="form-control measurment-field"
              name="corner_wall_verticle_height" 
              id="corner_wall_verticle_height" 
              placeholder="Height"
              value={current.corners}
              onChange={e => setCurrent(c => ({ ...c, corners: e.target.value }))} />
            </div>
            </div>
          </div>
        </div>
      )}
      
      <h3 className="fieldset-heading subheading">
        <div>Doors
          <button type="button" onClick={handleAddFields} className="resetbtn addbtn">
              <img className="addremovecornersrc img-fluid" src="../public/assets/images/plus.svg" alt="" />
          </button>
        </div>
      </h3>
      <div className="form-design">  
        {measurements.doors.map((door, index) => (
          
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
                    onChange={(e) => handleInputChange(index, e)} />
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
                    onChange={(e) => handleInputChange(index, e)}
                    />
                    <button type="button" onClick={() => handleRemoveFields(index)} className="resetbtn deletebtn" id="adddoor"><img src="../public/assets/images/delete.svg" className="img-fluid" alt="" /></button>
                  </div>
                </div>
              </div>
              
            </div>
        ))}                         
        
                            
        </div>
      <h3 className="fieldset-heading subheading">
        <div>Windows
          <button type="button" onClick={addWindowElement} className="resetbtn addbtn">
              <img className="addremovecornersrc img-fluid" src="../public/assets/images/plus.svg" alt="" />
          </button>
        </div>
      </h3>
      <div className="form-design">   
        {windowElement.map((window, indexW) => 
          <div className="row" key={indexW}>
            <div className="col-md-6">
              <div className="form-group">
                <label className="form-label">Width</label>
                  <input 
                  type="number" 
                  className="form-control measurment-field" 
                  placeholder="Width" 
                  //value={current.windows.with}
                  //onChange={e => setCurrent(c => ({ ...c, windows: e.target.value }))}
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
                  //value={current.windows.with}
                  //onChange={e => setCurrent(c => ({ ...c, windows: e.target.value }))}
                  />
                  <button type="button" onClick={() => removeWindowElement(window)} className="resetbtn deletebtn" id="addwindow"><img src="../public/assets/images/delete.svg" className="img-fluid" alt="" /></button>
                </div>
              </div>
            </div>
            
          </div>
        )}                        
        
      
      </div>


      </div>
      <div className="another-wall-data">
        {walls.length > 0 && (
          <h3 className="subheading">Added Walls</h3>
        )}
        
        
        {walls.map((w, i) => (
          <div key={i} className="row">
          <div className="col-md-6">
            <h6>Wall {i + 1}</h6>
            <h6>
              <p>{w.length} <span className="imperial-text">{imperial}</span> X {w.height} <span className="imperial-text">{imperial}</span></p>
            </h6>
            <h6>Corner Wall Vertical Height</h6>
            <h6>
              <p>20</p>
            </h6>
          </div>
          <div className="col-md-6">
          <p>1 doors, 1 windows</p>
          </div>
        </div>
          
        ))}
      </div>
      

      
        <button disabled={walls.length === 0} onClick={onNext} className="next action-button">
          Next
        </button>

        <button
          disabled={!canProceed}
          onClick={addWall}
          className="action-button add-another"
        >
          Add Wall
        </button>

        <button onClick={onPrev} className="previous action-button-previous">
          Previous
        </button>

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
    
    </fieldset>
  );
}
