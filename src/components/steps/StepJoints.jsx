import React from 'react';

export default function StepJoints({ joint, crate, color, onChange, onNext, onPrev }) {
 
  return (
    <fieldset>
      <div className="form-box">
        <h3 className="fieldset-heading">Joint Style
          <button type="button" 
          onClick={() => {
            onChange(joint, null);
            onChange(crate, '');
          }} 
          className="resetbtn" id="reset_stone"><img src="assets/images/reset.svg" className="img-fluid" alt="" /></button>
        </h3>
        <h3 className="fieldset-heading subheading">Joint Type</h3>
        <div className="stone-pattern stonesgap">
          <ul>
            <li>
              <div className="stonedesign">
                <input type="radio" className="form-field stone_field"
                  id='joint1'
                  name="joint"
                  checked={joint === 1}
                  onChange={() => onChange(1, crate)}
                />
                <label className="checklabel" htmlFor='joint1'>
                  <strong>NO JOINT</strong>
                </label>
              </div>
            </li>
            <li>
              <div className="stonedesign">
                <input type="radio" className="form-field stone_field"
                  id='joint2'
                  name="joint"
                  checked={joint === 2}
                  onChange={() => onChange(2, crate)}
                />
                <label className="checklabel" htmlFor='joint2'>
                  <strong>1/2" JOINT</strong>
                </label>
              </div>
            </li>
          </ul>
        </div>
        <h3 className="fieldset-heading subheading">Crate</h3>
        <div className="stone-pattern stonesgap">
          <ul>
            {color != 1 &&(
              <li>
                <div className="stonedesign">
                  <input type="radio" className="form-field stone_field" 
                    id='crate1'
                    name="crate"
                    checked={crate === 'textured'}
                    onChange={() => onChange(joint, 'textured')}
                  />
                  <label className="checklabel" htmlFor='crate1'>
                    <strong>Textured</strong>
                  </label>
                </div>
              </li>
            )}
            
            <li>
              <div className="stonedesign">
                <input type="radio" className="form-field stone_field"
                  id='crate2' 
                  name="crate"
                  checked={crate === 'splitface'}
                  onChange={() => onChange(joint, 'splitface')}
                />
                <label className="checklabel" htmlFor='crate2'>
                  <strong>Splitface</strong>
                </label>
              </div>
            </li>
          </ul>
        </div>
      </div>
      
      <input type="button" className="next action-button" disabled={!joint || !crate} onClick={onNext} value="Calculate" /> 
      <input type="button" onClick={onPrev} className="previous action-button-previous" value="Previous" />
    </fieldset>
  );
}
