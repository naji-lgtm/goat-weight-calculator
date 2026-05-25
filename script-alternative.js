// Store measurements
let measurements = {
    heartGirth: 0,
    hg: 0,
    shg: 0
};

let currentStep = 1;

/**
 * Navigate to a specific step
 */
function goToStep(stepNumber) {
    // Validate current step before moving forward
    if (stepNumber > currentStep) {
        if (!validateCurrentStep()) {
            return;
        }
    }

    // Hide all cards
    document.querySelectorAll('.measurement-card').forEach(card => {
        card.classList.remove('active');
    });

    // Show target card
    document.getElementById('step' + stepNumber).classList.add('active');

    // Update progress indicators
    updateProgressIndicators(stepNumber);

    // Update progress bar
    updateProgressBar(stepNumber);

    // Store current step
    currentStep = stepNumber;

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

/**
 * Validate current step input
 */
function validateCurrentStep() {
    let input, value, fieldName;

    switch (currentStep) {
        case 1:
            input = document.getElementById('heartGirthInput');
            fieldName = 'Heart Girth';
            break;
        case 2:
            input = document.getElementById('hgInput');
            fieldName = 'Height at Withers';
            break;
        case 3:
            input = document.getElementById('shgInput');
            fieldName = 'Body Length';
            break;
        default:
            return true;
    }

    value = parseFloat(input.value);

    if (!value || value <= 0) {
        alert(`Please enter a valid ${fieldName} measurement greater than 0.`);
        input.focus();
        return false;
    }

    // Store the measurement
    if (currentStep === 1) measurements.heartGirth = value;
    if (currentStep === 2) measurements.hg = value;
    if (currentStep === 3) measurements.shg = value;

    return true;
}

/**
 * Update progress indicators
 */
function updateProgressIndicators(stepNumber) {
    // Reset all steps
    document.querySelectorAll('.step').forEach(step => {
        step.classList.remove('active', 'completed');
    });

    // Mark completed steps
    for (let i = 1; i < stepNumber; i++) {
        document.getElementById('step' + i + '-indicator').classList.add('completed');
    }

    // Mark active step
    document.getElementById('step' + stepNumber + '-indicator').classList.add('active');
}

/**
 * Update progress bar
 */
function updateProgressBar(stepNumber) {
    const progressFill = document.getElementById('progressFill');
    const percentage = (stepNumber / 4) * 100;
    progressFill.style.width = percentage + '%';
}

/**
 * Calculate goat weight
 */
function calculateWeight() {
    // Validate step 3 input
    if (!validateCurrentStep()) {
        return;
    }

    // Calculate weight using formula: (Heart Girth × HG × SHG) / 660
    const weightKg = (measurements.heartGirth * measurements.hg * measurements.shg) / 660;
    const weightLbs = weightKg * 2.20462;

    // Display results
    displayResults(weightKg, weightLbs);

    // Go to results step
    goToStep(4);
}

/**
 * Display calculation results
 */
function displayResults(kg, lbs) {
    // Format numbers
    const kgFormatted = kg.toFixed(2);
    const lbsFormatted = lbs.toFixed(2);

    // Update result displays
    document.getElementById('resultKg').textContent = kgFormatted + ' kg';
    document.getElementById('resultLbs').textContent = lbsFormatted + ' lbs';

    // Show calculation breakdown
    const breakdown = document.getElementById('calculationBreakdown');
    breakdown.innerHTML = `
        <p style="margin-top: 10px; color: #666;">
            (${measurements.heartGirth} × ${measurements.hg} × ${measurements.shg}) / 660 = ${kgFormatted} kg
        </p>
    `;

    // Show measurements summary
    const summary = document.getElementById('measurementsSummary');
    summary.innerHTML = `
        <h4>Your Measurements:</h4>
        <p>📏 Heart Girth: ${measurements.heartGirth} cm</p>
        <p>📐 Height at Withers (HG): ${measurements.hg} cm</p>
        <p>📏 Body Length (SHG): ${measurements.shg} cm</p>
    `;
}

/**
 * Restart calculator
 */
function restartCalculator() {
    // Reset measurements
    measurements = {
        heartGirth: 0,
        hg: 0,
        shg: 0
    };

    // Clear inputs
    document.getElementById('heartGirthInput').value = '';
    document.getElementById('hgInput').value = '';
    document.getElementById('shgInput').value = '';

    // Go back to step 1
    currentStep = 1;
    goToStep(1);
}

// Add Enter key support for inputs
document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('heartGirthInput').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            goToStep(2);
        }
    });

    document.getElementById('hgInput').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            goToStep(3);
        }
    });

    document.getElementById('shgInput').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            calculateWeight();
        }
    });

    // Focus on first input
    document.getElementById('heartGirthInput').focus();
});

// Prevent negative numbers
document.querySelectorAll('input[type="number"]').forEach(input => {
    input.addEventListener('input', function() {
        if (this.value < 0) {
            this.value = 0;
        }
    });
});

// Made with Bob
