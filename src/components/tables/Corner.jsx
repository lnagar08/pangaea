
const sizesCorner = [
  { id: 1, label: '2" x 24"', area: 2, lftPerBunder: 1, pcsPerCrate: 300, bundlePerCrate: 50, crateCoverage: 50 },
  { id: 2, label: '4" x 24"', area: 4, lftPerBunder: 2, pcsPerCrate: 150, bundlePerCrate: 25, crateCoverage: 50 },
  { id: 3, label: '6" x 24"', area: 6, lftPerBunder: 2, pcsPerCrate: 100, bundlePerCrate: 25, crateCoverage: 50 },
  { id: 4, label: '8" x 24"', area: 8, lftPerBunder: 2, pcsPerCrate: 75, bundlePerCrate: 25, crateCoverage: 50 },
  { id: 5, label: '2" x 18"', area: 2, lftPerBunder: 1, pcsPerCrate: 300, bundlePerCrate: 50, crateCoverage: 50 },
  { id: 6, label: '4" x 18"', area: 4, lftPerBunder: 2, pcsPerCrate: 150, bundlePerCrate: 25, crateCoverage: 50 },
  { id: 7, label: '6" x 18"', area: 6, lftPerBunder: 2, pcsPerCrate: 100, bundlePerCrate: 25, crateCoverage: 50 },
  { id: 8, label: '8" x 18"', area: 8, lftPerBunder: 2, pcsPerCrate: 75, bundlePerCrate: 25, crateCoverage: 50 },
  { id: 9, label: '10" x 18"', area: 10, lftPerBunder: 2.5, pcsPerCrate: 60, bundlePerCrate: 20, crateCoverage: 50 },
  { id: 10,label: '10" x 24"', area: 10, lftPerBunder: 2.5, pcsPerCrate: 60, bundlePerCrate: 20, crateCoverage: 50 },
];

export default function Corner(stoneSize){
    
    const isDecimal = (value) => {
        return typeof value === 'number' && !Number.isInteger(value) && Number.isFinite(value);
    };

    const selectedSizes= sizesCorner.filter(row => stoneSize.pattern.sizes.includes(row.id));

    let sizes = [];
    let footerArea = 0, footerBundle = 0, footerPcs = 0, footerCrate = 0, totalBundle = 0, totalPcs = 0, totalCrate= 0, sizePerPcs = 0;

    selectedSizes.map((size) => {
        let percentage = stoneSize.pattern.percentages[size.id];
        let sizeArea = stoneSize.totalCornerArea * percentage / 100;

        let sizeLftPerBunder = size.lftPerBunder;
        let crate = size.crateCoverage;
        if(stoneSize.type === 'm'){
            sizeLftPerBunder = sizeLftPerBunder / 3.281;
            crate = crate / 3.281;
        }
        
        totalBundle = sizeArea / sizeLftPerBunder;
        if(isDecimal(totalBundle)){
            totalBundle = Math.trunc(totalBundle) + 1;
        }

        sizePerPcs = size.pcsPerCrate / size.bundlePerCrate;
        totalPcs = totalBundle * sizePerPcs;

        if(sizeArea >= crate){
            totalCrate = Math.trunc(sizeArea / crate);
        }

        let newSize = {
            'label': size.label,
            'area': sizeArea,
            'bundle': totalBundle,
            'pcs': totalPcs,
            'crate': totalCrate
        };
        sizes.push(newSize);

        footerArea += sizeArea;
        footerBundle += totalBundle;
        footerPcs += totalPcs;
        footerCrate += totalCrate;
    });
    //console.log(selectedSizes);
    return (
        <div className="table-responsive">
            <table className="table">
                <thead className="thead-dark">
                <tr>
                    <th>Size</th>
                    <th>Area (l<span className="imperial-text">{stoneSize.type}</span>)</th>
                    <th>Bundles</th>
                    <th>Pieces</th>
                    <th>{stoneSize.crate} Crates</th>
                </tr>
                </thead>
                <tbody>
                    {sizes.map((size, index) => {
                        return (
                        <tr key={index}>
                            <td>{size.label}</td>
                            <td>{size.area}</td>
                            <td>{size.bundle}</td>
                            <td>{size.pcs}</td>
                            <td>{size.crate}</td>
                        </tr>
                        );
                        
                    })}
                    
                    <tr className="total">
                        <td>Total</td>
                        <td>{footerArea}</td>
                        <td>{footerBundle}</td>
                        <td>{footerPcs}</td>
                        <td>{footerCrate}</td>
                    </tr>
                </tbody>
            </table>
        </div>
    );
}