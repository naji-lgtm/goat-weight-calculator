// Get form and result elements
const form = document.getElementById('goatForm');
const resultDiv = document.getElementById('result');
const weightValue = document.getElementById('weightValue');
const weightPounds = document.getElementById('weightPounds');

// Add event listener to form submission
form.addEventListener('submit', function(e) {
    e.preventDefault();
    calculateGoatWeight();
});

/**
 * Calculate goat weight using the formula:
 * Weight (kg) = (Heart Girth × HG × SHG) / 660
 */
function calculateGoatWeight() {
    // Get input values
    const heartGirth = parseFloat(document.getElementById('heartGirth').value);
    const hg = parseFloat(document.getElementById('hg').value);
    const shg = parseFloat(document.getElementById('shg').value);

    // Validate inputs
    if (isNaN(heartGirth) || isNaN(hg) || isNaN(shg)) {
        alert('Please enter valid numbers for all measurements.');
        return;
    }

    if (heartGirth <= 0 || hg <= 0 || shg <= 0) {
        alert('All measurements must be greater than zero.');
        return;
    }

    // Calculate weight using the formula
    const weightKg = (heartGirth * hg * shg) / 660;
    
    // Convert to pounds (1 kg = 2.20462 lbs)
    const weightLbs = weightKg * 2.20462;

    // Display results
    displayResults(weightKg, weightLbs);
}

/**
 * Display the calculated weight results
 */
function displayResults(kg, lbs) {
    // Format numbers to 2 decimal places
    const kgFormatted = kg.toFixed(2);
    const lbsFormatted = lbs.toFixed(2);

    // Update result elements
    weightValue.textContent = `${kgFormatted} kg`;
    weightPounds.textContent = `(${lbsFormatted} lbs)`;

    // Show result div with animation
    resultDiv.classList.remove('hidden');

    // Scroll to result smoothly
    resultDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

/**
 * Reset the form and hide results
 */
function resetForm() {
    // Reset form fields
    form.reset();
    
    // Hide result div
    resultDiv.classList.add('hidden');
    
    // Focus on first input
    document.getElementById('heartGirth').focus();
}

// Add input validation to prevent negative numbers
const inputs = document.querySelectorAll('input[type="number"]');
inputs.forEach(input => {
    input.addEventListener('input', function() {
        if (this.value < 0) {
            this.value = 0;
        }
    });
});

// Focus on first input when page loads
window.addEventListener('load', function() {
    document.getElementById('heartGirth').focus();
});

// Made with Bob
