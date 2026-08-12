document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('predictionForm');
    const resultBox = document.getElementById('resultBox');
    const speciesText = document.getElementById('speciesText');
    const confidenceText = document.getElementById('confidenceText');

    if (!form) return;

    form.addEventListener('submit', async (e) => {
        e.preventDefault(); // Page refresh hone se rokne ke liye

        // Form ke inputs se input values fetch karna
        const sepalLengthInput = document.querySelector('input[name="sepal_length"]');
        const sepalWidthInput = document.querySelector('input[name="sepal_width"]');
        const petalLengthInput = document.querySelector('input[name="petal_length"]');
        const petalWidthInput = document.querySelector('input[name="petal_width"]');

        // FastAPI ke liye payload object banana
        const payload = {
            sepal_length: parseFloat(sepalLengthInput.value),
            sepal_width: parseFloat(sepalWidthInput.value),
            petal_length: parseFloat(petalLengthInput.value),
            petal_width: parseFloat(petalWidthInput.value)
        };

        try {
            // FastAPI server ke /predict endpoint par POST request bhejna
            const response = await fetch('/predict', {
                method: 'POST',
                headers: { 
                    'Content-Type': 'application/json' 
                },
                body: JSON.stringify(payload)
            });

            if (!response.ok) {
                throw new Error('API server status check failed.');
            }
            
            const data = await response.json();
            
            // Backend se aaye hue data ko design me set karna
            speciesText.textContent = data.species_name;
            confidenceText.textContent = `${(data.confidence * 100).toFixed(1)}%`;
            
            // Hidden result box ko display: block karke active karna aur smoothly scroll karna
            resultBox.style.display = 'block';
            resultBox.scrollIntoView({ behavior: 'smooth' });

        } catch (err) {
            alert('Prediction Error: ' + err.message);
        }
    });
});
