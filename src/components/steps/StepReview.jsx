import React, { useEffect, useState } from 'react';
import Size from '../tables/Size';
import Corner from '../tables/Corner';
import colorsService from '../../services/colors.service';
import enquiryService from '../../services/enquiry.service';
import wallsService from '../../services/walls.service';
import WallDoorsDataServices from '../../services/wall_doors.service';
import WallWindowsDataServices from '../../services/wall_windows.service';
import EnquirySizesDataServices from '../../services/enquiry_sizes';

export default function StepReview({ data, onPrev }) {
  const [color, setColor] = useState([]);
  const [error, setError] = useState(null);
  const [walls, setWalls] = useState([]);
  const [wallMain, setWallMain] = useState(data.measurements.walls);
  const [wallsOther, setWallsOther] = useState(data.measurements.otherWall);
  const [selectedSizes, setSelectedSizes] = useState(data.pattern.percentages);
  
  useEffect(() => {

      if(wallsOther.length > 0 ){
        wallsOther.map((wall) => {
          walls.push(wall);
        });
      }
      if(wallMain.length > 0 ){
        walls.push(wallMain);
      }
      
      colorsService.get(data.color)
        .then(response => {
          setColor(response.data);
        })
        .catch(e =>{
          setError(e);
        });
      
      // Create Enquiry
      enquiryService.create(data)
      .then(res => {
        if(res.data.id){
          handlePostWallData(res.data.id);
          handlePostSizes(res.data.id);
        }
      })
      .catch(e => {
        alert(e);
      });
      //console.log(selectedSizes);
    }, []);
    

  const isDecimal = (value) => {
    return typeof value === 'number' && !Number.isInteger(value) && Number.isFinite(value);
  };

  const handlePostWallData = (enquiryID) => {
    
    walls.map((wall) =>{
      const wallArr = {
        'enquiryid': enquiryID,
        'length': wall.length,
        'height': wall.height,
        'corner': wall.hasCorner ? wall.corner : 0
      }
      wallsService.create(wallArr)
      .then(res => {
        if(wall.doors.length > 0){
          handlePostDoors(res.data.id, wall.doors);
        }
        if(wall.windows.length > 0){
          handlePostWindows(res.data.id, wall.windows);
        }
      })
      .catch(e => {
        alert(e);
      });
    });
  }

  const handlePostDoors = (wallID, doors) => {
    
    doors.map((door) => {
      const doorArr = {
        'wallid': wallID,
        'width': door.width,
        'height': door.height
      }
      WallDoorsDataServices.create(doorArr)
      .then(response => {
        console.log('door created!');
      })
      .catch(e => {
        alert(e);
      })
    })
  }
  const handlePostWindows = (wallID, windows) => {
    windows.map((win) => {
      const windowArr = {
        'wallid': wallID,
        'width': win.width,
        'height': win.height
      }
      WallWindowsDataServices.create(windowArr)
      .then(response => {
        console.log('windows created!');
      })
      .catch(e => {
        alert(e);
      })
    });
    
  }
  const handlePostSizes = (enquiryid) =>{
    Object.keys(selectedSizes).map((key) =>{
      const size = {
        'enquiryid': enquiryid,
        'id': key,
        'percentage': selectedSizes[key]
      }
      
      EnquirySizesDataServices.create(size)
      .then(res => {
        console.log('sizes created!');
      })
      .catch(e => {
        alert(e);
      });
      });
    
  }

  let totalArea = 0;
  let totalDoors = 0;
  let totalWindows = 0
  let totalExstraSpace = 0;
  let totalCorner = 0;
  
  walls.map((wall) =>{
    
    totalArea += wall.length * wall.height;

    if(wall.doors.length > 0){
      wall.doors.map((door) =>{
        totalDoors += door.width * door.height;
      })
    }
    if(wall.windows.length > 0){
      wall.windows.map((win) =>{
        totalWindows += win.width * win.height;
      })
    }

    if(wall.hasCorner && wall.corners > 0){
      totalCorner += parseFloat(wall.corners);
    }
    
  });
  totalExstraSpace = totalDoors + totalWindows;

  let flatDeductionforCorner = 0.5 * totalCorner;
   
  let netWallArea = totalArea - totalExstraSpace;

  let adjustFlatArea = netWallArea - flatDeductionforCorner;

  let totalLenealCorner = 0;
  let factor = 10;
  if(totalCorner > 0){
    let wastageCorner = totalCorner * factor / 100;
    totalLenealCorner = totalCorner + wastageCorner;
  }

  let wastage = adjustFlatArea * factor / 100;

  let finalFlatWithWastage = adjustFlatArea + wastage;

  let type = data.measurements.type;

  if(data.joint === 2){
    let jointInstallastion = finalFlatWithWastage * 13 / 100;

    finalFlatWithWastage = finalFlatWithWastage - jointInstallastion;
  }
  
  if(isDecimal(finalFlatWithWastage)){
    finalFlatWithWastage = finalFlatWithWastage.toFixed(2);
  }
  if(isDecimal(totalLenealCorner)){
    totalLenealCorner = totalLenealCorner.toFixed(2);
  }
  return (
    <fieldset>
      <div className="form-box">
        <div className="reviewdiv">
        
          {error &&(
            <>
            {error}
            </>
          )}
          {!error && color && (
            <div className="reviewimg">
              <img src={color.file} className="img-fluid" alt="" />
              <strong>{color.name}</strong>
            </div>
          )}
          
          <div className='row'>
              <div className="col-md-12">
                <h4>Wall Stones</h4>
                <ul>
                  <li><strong>Total Area</strong><span>{finalFlatWithWastage} sq <span className="imperial-text">{type}</span></span></li>
                  <li><strong>Waste Factor*</strong><span>{factor}%</span></li>
                </ul>
              </div>
              <div className="col-md-12">
                <Size pattern={data.pattern} type={type} totalArea={finalFlatWithWastage} crate={data.crate} color={data.color} />
              </div>

              { totalCorner > 0 && (
                <>
                <div className="col-md-12">
                <h4>Corner Stones</h4>
                <ul>
                  <li><strong>Total Area</strong><span>{totalLenealCorner} Lineal <span className="imperial-text">{type}</span></span></li>
                  <li><strong>Waste Factor*</strong><span>{factor}%</span></li>
                </ul>
              </div>
              <div className="col-md-12">
                <Corner pattern={data.pattern} type={type} totalCornerArea={totalLenealCorner} />
              </div>
                </>
              )}
              
          </div>

        </div>
        <div className="thanksbox">
          <img src="../public/assets/images/check.svg" className="img-fluid" alt="" />
          <h4>Thanks! Your calculation is complete. Ready to take the next step?</h4>
          <div className="thanksboxbtn"><a href="https://www.pangaeanaturalstone.com/contact" className="btn btn-info">CONTACT A DEALER NEAR YOU</a><br></br>
          <a href="https://pangaeastone.renoworks.com/" className="btn btn-info infoother">SEE IN OUR ONLINE VISUALIZER</a>
          </div>
        </div>
        <div className="disclaimers">
          <p><strong>Disclaimers:</strong></p>
          <p>*A standard 10% waste factor has been added to your calculation to account for cuts and breakage.</p>
          <p>This tool provides an estimate only. Actual material needs may vary based on your project. For precise requirements, consult with a professional or a dealer in your area.</p>
                        
        </div>
      </div>
      <input type="button" onClick={onPrev} className="previous action-button-previous" value="Previous" />
      
    </fieldset>
  );
}
