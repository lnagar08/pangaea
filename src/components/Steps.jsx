function Steps({step}){
    return (
        <ul id="progressbar">
            <li className={`color ${step >= 1 ? 'active' : ''}`} data-step="1"><strong>Color</strong></li>
            <li className={`pattern ${step >= 2 ? 'active' : ''}`} data-step="2"><strong>Pattern</strong></li>
            <li className={`size ${step >= 3 ? 'active' : ''}`} data-step="3"><strong>Measurements</strong></li>
            <li className={`walls ${step >= 4 ? 'active' : ''}`} data-step="4"><strong>Joints</strong></li>
            <li className={`review ${step === 5 ? 'active' : ''}`}><strong>Review</strong></li>
        </ul>
    );
}
export default Steps