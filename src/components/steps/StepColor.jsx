import { useState } from 'react';

export default function StepColor({ colorArr, color, onChange, onNext, onReset }) {
  const [selectedColor, setSelectedColor] = useState(color);
  
  return (
    <fieldset>
      <div className="form-box">
        <h3 className="fieldset-heading">Select Stone Color 
          <button 
          type="button" 
          onClick={() => {
            onReset();
            setSelectedColor(null);
          }} 
          id="resetColor" 
          className="resetbtn">
            <img src="./assets/images/reset.svg" className="img-fluid" alt="" /></button></h3>
        <div className="form-group">
          <div className="stone-pattern stonecolor">
              <ul className="stonecolor">
                {colorArr.map(c => (
                  <li key={c.id} className="stonedesign">
                    <div className="stonedesign">
                      <input
                      className="form-field" 
                      type="radio"
                      id={`color${c.id}`}
                      name="color"
                      checked={color === c.id}
                      onChange={() => {
                        onChange(c.id)
                        setSelectedColor(c.id);
                      }}
                    />
                    <label className="checklabel" htmlFor={`color${c.id}`}>
                      <img src={c.file} alt={c.name} className="img-fluid" />
                      <strong>{c.name}</strong>
                    </label>
                    </div>
                    
                  </li>
                ))}
              </ul>
          </div>
        </div>    
      </div>
      <button
        disabled={!selectedColor}
        onClick={onNext}
        className="measurement-next action-button"
      >
        Next
      </button>
    </fieldset>
  );
}
