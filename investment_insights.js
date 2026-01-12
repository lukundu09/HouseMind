document.addEventListener('DOMContentLoaded', function() {
    const houseSize = localStorage.getItem('insightHouseSize');
    const acreLot = localStorage.getItem('insightAcreLot');
    document.getElementById('insight-house-size').textContent = houseSize ? `${houseSize} sqft` : 'House Size';
    document.getElementById('insight-acre-lot').textContent = acreLot ? `${acreLot} acres` : 'Acre Lot';
    const result = JSON.parse(localStorage.getItem('investmentResult'));
    if (result) {
        document.getElementById('insight-label').textContent = result.Investment_label;
        document.getElementById('insight-roi').textContent = result.ROI_score;
        document.getElementById('insight-note').textContent = result.Note;

        // Try to get price from result, fallback to localStorage or placeholder
        if (result.Predicted_price) {
            document.getElementById('insight-price').textContent = `$${result.Predicted_price}`;
        } else if (result.price) {
            document.getElementById('insight-price').textContent = `$${result.price}`;
        } else {
            document.getElementById('insight-price').textContent = localStorage.getItem('insightPrice') || 'Price';
        }

        document.getElementById('insight-location').textContent = localStorage.getItem('insightLocation') || 'Location';
        document.getElementById('insight-bed').textContent = localStorage.getItem('insightBed') || 'Beds';
        document.getElementById('insight-bath').textContent = localStorage.getItem('insightBath') || 'Bath';
    } else {
        document.body.innerHTML = '<section class="container"><div class="property-details"><p>No investment result found. Please submit the form first.</p></div></section>';
    }
});
