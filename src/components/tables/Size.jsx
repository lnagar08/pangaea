
const sizesStone = [
  { id: 1, label: '2" x 24"', area: 2, bundle: 2, pcs: 6, splitface_bundles: 80, textured_bundles: 100, splitface_sqft: 160, textured_sqft: 200 },
  { id: 2, label: '4" x 24"', area: 4, bundle: 4, pcs: 6, splitface_bundles: 40, textured_bundles: 50, splitface_sqft: 160, textured_sqft: 200 },
  { id: 3, label: '6" x 24"', area: 6, bundle: 4, pcs: 4, splitface_bundles: 40, textured_bundles: 50, splitface_sqft: 160, textured_sqft: 200 },
  { id: 4, label: '8" x 24"', area: 8, bundle: 4, pcs: 3, splitface_bundles: 40, textured_bundles: 50, splitface_sqft: 160, textured_sqft: 200 },
  { id: 5, label: '2" x 18"', area: 2, bundle: 2, pcs: 6, splitface_bundles: 80, textured_bundles: 100, splitface_sqft: 160, textured_sqft: 200 },
  { id: 6, label: '4" x 18"', area: 4, bundle: 4, pcs: 6, splitface_bundles: 40, textured_bundles: 50, splitface_sqft: 160, textured_sqft: 200 },
  { id: 7, label: '6" x 18"', area: 6, bundle: 4, pcs: 4, splitface_bundles: 40, textured_bundles: 50, splitface_sqft: 160, textured_sqft: 200 },
  { id: 8, label: '8" x 18"', area: 8, bundle: 4, pcs: 3, splitface_bundles: 40, textured_bundles: 50, splitface_sqft: 160, textured_sqft: 200 },
  { id: 9, label: '10" x 18"', area: 10, bundle: 5, pcs: 3, splitface_bundles: 32, textured_bundles: 40, splitface_sqft: 160, textured_sqft: 200 },
  { id: 10,label: '10" x 24"', area: 10, bundle: 5, pcs: 3, splitface_bundles: 32, textured_bundles: 40, splitface_sqft: 160, textured_sqft: 200 },
];

export default function Size(stoneSize){

    //console.log(stoneSize.crate);
    const isDecimal = (value) => {
        return typeof value === 'number' && !Number.isInteger(value) && Number.isFinite(value);
    };

    const selectedSizes = sizesStone.filter(row => stoneSize.pattern.sizes.includes(row.id));
    
    let sizes = [];
    let footerArea = 0, footerBundle = 0, footerPcs = 0, footerCrate = 0, totalBundle = 0, totalPcs = 0;

    selectedSizes.map((size) => {
        let percentage = stoneSize.pattern.percentages[size.id];
        let sizeArea = stoneSize.totalArea * percentage / 100;
        sizeArea = Number(sizeArea.toFixed(2), 10);

        let sizeBundle = size.bundle;
        let sizePcs = size.pcs;
        let crate = 0;
        if(stoneSize.crate === 'textured'){
            crate = size.textured_sqft;
        }
        if(stoneSize.crate === 'splitface'){
            crate = size.splitface_sqft;
            if(stoneSize.color === 4){
                if(size.area === 2){
                    sizeBundle = 1.5;
                }
                if(size.area === 4 || size.area === 6 || size.area === 8){
                    sizeBundle = 3;
                }
                if(size.area === 10){
                    sizePcs = 4;
                }
                crate = 180;
            }
        }
        
        if(stoneSize.type === 'm'){
            sizeBundle = sizeBundle / 10.764;
            crate = crate / 10.764;
        }

        totalBundle = sizeArea / sizeBundle;
        
        if(isDecimal(totalBundle)){
            totalBundle = Math.trunc(totalBundle) + 1;
        }

        totalPcs = totalBundle * sizePcs;
        
        let totalCrate = 0;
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
    })
    
    
    return (
        <div className="table-responsive">
            <table className="table">
                <thead className="thead-dark">
                <tr>
                    <th>Size</th>
                    <th>Area (sq<span className="imperial-text">{stoneSize.type}</span>)</th>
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