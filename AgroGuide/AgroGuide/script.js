document.getElementById('farmForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Show loading state
    const submitBtn = document.getElementById('submitBtn');
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Analyzing...';
    submitBtn.disabled = true;
    
    // Simulate API call with setTimeout
    setTimeout(() => {
        // Get form values
        const formData = {
            nitrogen: parseFloat(document.getElementById('nitrogen').value),
            phosphorus: parseFloat(document.getElementById('phosphorus').value),
            potassium: parseFloat(document.getElementById('potassium').value),
            ph: parseFloat(document.getElementById('ph').value),
            texture: document.getElementById('texture').value,
            temperature: parseFloat(document.getElementById('temperature').value),
            humidity: parseFloat(document.getElementById('humidity').value),
            rainfall: parseFloat(document.getElementById('rainfall').value),
            season: document.getElementById('season').value
        };
        
        // Mock recommendation algorithm
        const recommendations = getRecommendations(formData);
        
        // Display results
        displayResults(recommendations);
        
        // Reset button
        submitBtn.innerHTML = '<i class="fas fa-calculator"></i> Get Recommendations';
        submitBtn.disabled = false;
    }, 1500);
});

function getRecommendations(data) {
    // Mock ML model logic (in a real app, this would call your Flask API)
    const crops = ['Rice', 'Wheat', 'Maize', 'Cotton', 'Soybean', 'Potato', 'Tomato'];
    const fertilizers = ['Urea', 'DAP', 'NPK', 'Organic Compost', 'Potash'];
    const marketTrends = ['High', 'Medium', 'Low'];
    
    // Simple decision logic based on inputs
    let recommendedCrop;
    if (data.temperature > 30 && data.rainfall > 500) {
        recommendedCrop = 'Rice';
    } else if (data.temperature < 25 && data.ph > 6.5) {
        recommendedCrop = 'Wheat';
    } else if (data.texture === 'loamy' && data.humidity > 60) {
        recommendedCrop = 'Maize';
    } else {
        recommendedCrop = crops[Math.floor(Math.random() * crops.length)];
    }
    
    // Calculate water requirement (mock)
    const waterReq = (data.rainfall < 300) ? 
        (500 + Math.random() * 200).toFixed(0) : 
        (300 + Math.random() * 150).toFixed(0);
    
    return {
        crop: recommendedCrop,
        water: `${waterReq} mm/season`,
        fertilizer: fertilizers[Math.floor(Math.random() * fertilizers.length)],
        sustainability: `${70 + Math.floor(Math.random() * 25)}/100`,
        market: marketTrends[Math.floor(Math.random() * marketTrends.length)],
        rotation: ['Legumes', 'Vegetables', 'Pulses'][Math.floor(Math.random() * 3)],
        profit: `$${(500 + Math.random() * 1000).toFixed(0)}/hectare`
    };
}

function displayResults(data) {
    document.getElementById('cropName').textContent = data.crop;
    document.getElementById('waterReq').textContent = data.water;
    document.getElementById('fertilizer').textContent = data.fertilizer;
    document.getElementById('sustainability').textContent = data.sustainability;
    document.getElementById('marketDemand').textContent = data.market;
    document.getElementById('cropRotation').textContent = data.rotation;
    document.getElementById('profit').textContent = data.profit;
    
    // Show results section
    document.getElementById('resultSection').style.display = 'block';
    
    // Scroll to results
    document.getElementById('resultSection').scrollIntoView({ behavior: 'smooth' });
}