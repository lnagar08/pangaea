import { useState, useEffect, useRef } from 'react';

export default function StepPattern({ patternArr, sizeArr, color, pattern, onChange, onNext, onPrev }) {
  const [selectedPattern, setSelectedPattern] = useState(pattern.type);
  const [selectedSizes, setSelectedSizes] = useState(pattern.sizes);
  const [percentages, setPercentages] = useState(pattern.percentages);
  const [sum, setSum] = useState(0);
  
  useEffect(() => {
    let total = Object.values(percentages).reduce((a,b) => a + (+b || 0), 0);
    setSum(total);

  }, [percentages]);

  const toggleSize = id => {
    
    let next = selectedSizes.includes(id)
      ? selectedSizes.filter(x => x !== id)
      : [...selectedSizes, id].slice(0, selectedPattern);

    setSelectedSizes(next);
    
    const { [id]: _, ...rest } = percentages;
    setPercentages(rest);
    
   
    onChange({ type: selectedPattern, sizes: next, percentages: rest });

    
  };

  const changePct = (id, v) => {
    
    let p = { ...percentages, [id]: v };

    setPercentages(p);

    let s = selectedSizes;
    if(selectedPattern === 1 && !selectedSizes.includes(id)){
                            
       s = selectedSizes.includes(id)
      ? selectedSizes.filter(x => x !== id)
      : [...selectedSizes, id].slice(0, selectedPattern);
    }

    onChange({ type: selectedPattern, sizes: s, percentages: p });
  };

  return (
    <fieldset>
      <div className="form-box">
        <h3 className="fieldset-heading">Select Stone Color 
          <button  onClick={() => {
            setSelectedPattern(null);
            setSelectedSizes([]);
            setPercentages({});
          }}
            type="button" 
            id="resetColor" 
            className="resetbtn">
            <img src="../public/assets/images/reset.svg" className="img-fluid" alt="" />
          </button></h3>
      </div>

      <div className="form-group">
        <div className="stone-pattern">
          
          <ul>
          {patternArr.map(p => (
            
            <li key={p.id}>
          <div className="stonedesign pattern-parent">
            <label className="checklabel">
              <input
                type="radio"
                name="pattern"
                className="form-field" 
                checked={selectedPattern == p.type}
                onChange={() => {
                  setSelectedPattern(p.id);
                  setSelectedSizes([]);
                  setPercentages({});
                }}
              />
              <img src={p.file} alt={p.label} className="img-fluid" />
              <strong>Pattern with {p.type} Stone Size{p.id > 1 && 's'}</strong>
            </label>
            {selectedPattern == p.type && (
              <div className="stone-pattern stoneheight">
             <h6>Select {selectedPattern} Sizes:</h6>
              <ul className="stoneheight">
                {sizeArr
                  .filter(s => color != 4 && s.type === 'all' || color === 4 && s.type === 'chinook')
                  .map(s => (
                    
                  <li key={s.id} className={`sizetype-${color === 4?"chinnok":"all"}`}>
                    <div className="stonedesign">
                    <label className="checklabel" htmlFor={s.id}>
                      <strong>{s.label}</strong>
                    </label>
                      <input
                        id={s.id}
                        type="checkbox"
                        className="form-field size-field" 
                        disabled={
                          !selectedSizes.includes(s.id) &&
                          selectedSizes.length >= selectedPattern
                        }
                        checked={selectedSizes.includes(s.id)}
                        onChange={() => {
                          toggleSize(s.id);
                          
                          if(selectedPattern === 1 && !selectedSizes.includes(s.id)){
                            
                            changePct(s.id, 100);
                          }
                          
                        }}
                      />
                      
                    {selectedSizes.includes(s.id) && p.id > 1 && (
                      <input
                        type="number" min="1" max="100"
                        className="form-field size-field" 
                        value={percentages[s.id] || ''}
                        placeholder="%"
                        onChange={e => changePct(s.id, e.target.value)}
                      />
                    )}
                    {selectedPattern === 1 && selectedSizes.includes(s.id) && (
                      <input 
                      type="hidden" 
                      className="form-field size-field" 
                      value={percentages[s.id] || ''}
                      />
                      
                    )}
                    </div>
                  </li>
                ))}
              </ul>
              
              </div>
            )}
          </div>
          </li>
        ))}
                
            
          </ul>
        
        </div>
      </div>

      <div className="step-info" style={{marginBottom:'30px'}}>
          <strong>Selected Size Is Equal To 100%</strong>
          <div className="progress">
              <div id="size_percentage" 
                className="progress-bar-striped progress-bar-animated" 
                role="progressbar" aria-valuenow="0" aria-valuemin="0" aria-valuemax="100" 
                style={{
                  width: `${sum}%`,
                  backgroundColor: '#007804',
                  textAlign: 'center',
                  color: '#fff'
                }}
              ></div>
          </div>
          {sum !== 100 &&<p className="text-danger">Must equal 100%</p>}
          
      </div>
      <button
        disabled={
          !selectedPattern ||
          selectedSizes.length !== selectedPattern ||
          sum !== 100 || Object.keys(percentages).length !== selectedPattern
        }
        onClick={onNext}
        className="measurement-next action-button"
      >
        Next
      </button>
      <button onClick={onPrev} className="previous action-button-previous">Previous</button>
    </fieldset>
  );
}
