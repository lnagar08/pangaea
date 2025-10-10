import React, { useState, useEffect } from 'react';
import StepColor from './steps/StepColor.jsx';
import StepPattern from './steps/StepPattern.jsx';
import StepMeasurements from './steps/StepMeasurements.jsx';
import StepJoints from './steps/StepJoints.jsx';
import StepReview from './steps/StepReview.jsx';
import Steps from './Steps.jsx';
import colorsService from '../services/colors.service.js';
import patternsService from '../services/patterns.service.js';
import sizesService from '../services/sizes.service.js';



const Wizard = () => {
  const [step, setStep] = useState(1);
  const [data, setData] = useState({
    color: null,
    pattern: { type: null, sizes: [], percentages: {} },
    measurements: { type: 'ft', otherWall: [], walls: { length: '', height: '', hasCorner: false, corners: 0, doors: [], windows: [] } },
    joint: null,
    crate: '',
  });

  const [colors, setColors] = useState([]);
  const [patterns, setPatterns] = useState([]);
  const [sizes, setSizes] = useState([]);

  useEffect(() => {

    colorsService.getAll()
      .then(response => {
        setColors(response.data);
      })
      .catch(e =>{
        alert(e);
      });

    patternsService.getAll()
      .then( response => {
        setPatterns(response.data);
      })
      .catch(e =>{
        alert(e);
      });

    sizesService.getAll()
      .then(response => {
        setSizes(response.data);
      })
      .catch(e => {
        alert(e);
      });
    
  }, []);

  const next = () => setStep(prev => Math.min(prev + 1, 5));
  const prev = () => setStep(prev => Math.max(prev - 1, 1));
  const update = (key, value) => setData(d => ({ ...d, [key]: value }));

  return (
    <>
    <Steps step={step} />
      {step === 1 && (
        <StepColor
          colorArr={colors}
          color={data.color}
          onChange={color => { update('color', color); next(); }}
          onNext={next}
          onReset={() => update('color', null)}
        />
      )}
      {step === 2 && (
        <StepPattern
          patternArr={patterns}
          sizeArr={sizes}
          color={data.color}
          pattern={data.pattern}
          onChange={pattern => update('pattern', pattern)}
          onNext={next}
          onPrev={prev}
        />
      )}
      {step === 3 && (
        <StepMeasurements
          measurements={data.measurements}
          onChange={measurements => update('measurements', measurements)}
          onNext={next}
          onPrev={prev}
        />
      )}
      {step === 4 && (
        <StepJoints
          joint={data.joint}
          crate={data.crate}
          color={data.color}
          onChange={(joint, crate) => update('joint', joint) || update('crate', crate)}
          onNext={next}
          onPrev={prev}
        />
      )}
      {step === 5 && (
        <StepReview
          data={data}
          onPrev={prev}
        />
      )}
    </>
  );
};

export default Wizard;
