// Form elements
const form = document.getElementById('itineraryForm');
const submitBtn = document.getElementById('submitBtn');
const submitText = document.getElementById('submitText');
const submitSpinner = document.getElementById('submitSpinner');
const successMessage = document.getElementById('successMessage');
const errorMessage = document.getElementById('errorMessage');
const errorText = document.getElementById('errorText');
const prefCharCount = document.getElementById('prefCharCount');
const preferencesTextarea = document.getElementById('preferences');

// Webhook URL - Replace with your n8n webhook URL
// This will be provided when you set up your n8n workflow
const WEBHOOK_URL = 'YOUR_N8N_WEBHOOK_URL_HERE';

// Character counter for preferences field
preferencesTextarea.addEventListener('input', function() {
    const count = this.value.length;
    prefCharCount.textContent = count;
    
    if (count > 500) {
        this.value = this.value.substring(0, 500);
        prefCharCount.textContent = 500;
    }
});

// Real-time validation
const destinationInput = document.getElementById('destination');
const daysInput = document.getElementById('days');
const budgetInput = document.getElementById('budget');
const travelModeSelect = document.getElementById('travelMode');
const travelersInput = document.getElementById('travelers');
const emailInput = document.getElementById('email');

// Validation functions
function validateDestination() {
    const destination = destinationInput.value.trim();
    const errorEl = document.getElementById('destinationError');
    
    if (!destination) {
        errorEl.textContent = 'Destination is required';
        return false;
    }
    if (destination.length < 2) {
        errorEl.textContent = 'Destination must be at least 2 characters';
        return false;
    }
    errorEl.textContent = '';
    return true;
}

function validateDays() {
    const days = parseInt(daysInput.value);
    const errorEl = document.getElementById('daysError');
    
    if (!daysInput.value) {
        errorEl.textContent = 'Number of days is required';
        return false;
    }
    if (days < 1 || days > 365) {
        errorEl.textContent = 'Please enter a valid number between 1 and 365';
        return false;
    }
    errorEl.textContent = '';
    return true;
}

function validateBudget() {
    const budget = parseFloat(budgetInput.value);
    const errorEl = document.getElementById('budgetError');
    
    if (!budgetInput.value) {
        errorEl.textContent = 'Budget is required';
        return false;
    }
    if (budget <= 0) {
        errorEl.textContent = 'Budget must be greater than 0';
        return false;
    }
    errorEl.textContent = '';
    return true;
}

function validateTravelMode() {
    const mode = travelModeSelect.value;
    const errorEl = document.getElementById('travelModeError');
    
    if (!mode) {
        errorEl.textContent = 'Please select a mode of travel';
        return false;
    }
    errorEl.textContent = '';
    return true;
}

function validateTravelers() {
    const travelers = parseInt(travelersInput.value);
    const errorEl = document.getElementById('travelersError');
    
    if (!travelersInput.value) {
        errorEl.textContent = 'Number of travelers is required';
        return false;
    }
    if (travelers < 1 || travelers > 50) {
        errorEl.textContent = 'Please enter a valid number between 1 and 50';
        return false;
    }
    errorEl.textContent = '';
    return true;
}

function validateEmail() {
    const email = emailInput.value.trim();
    const errorEl = document.getElementById('emailError');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (!email) {
        errorEl.textContent = 'Email is required';
        return false;
    }
    if (!emailRegex.test(email)) {
        errorEl.textContent = 'Please enter a valid email address';
        return false;
    }
    errorEl.textContent = '';
    return true;
}

// Attach real-time validation
destinationInput.addEventListener('blur', validateDestination);
destinationInput.addEventListener('input', function() {
    if (this.value.trim()) validateDestination();
});

daysInput.addEventListener('blur', validateDays);
daysInput.addEventListener('input', function() {
    if (this.value) validateDays();
});

budgetInput.addEventListener('blur', validateBudget);
budgetInput.addEventListener('input', function() {
    if (this.value) validateBudget();
});

travelModeSelect.addEventListener('change', validateTravelMode);

travelersInput.addEventListener('blur', validateTravelers);
travelersInput.addEventListener('input', function() {
    if (this.value) validateTravelers();
});

emailInput.addEventListener('blur', validateEmail);
emailInput.addEventListener('input', function() {
    if (this.value.trim()) validateEmail();
});

// Hide messages
function hideMessages() {
    successMessage.style.display = 'none';
    errorMessage.style.display = 'none';
}

// Show success message
function showSuccess() {
    hideMessages();
    successMessage.style.display = 'block';
    form.reset();
    prefCharCount.textContent = '0';
    
    // Scroll to success message
    successMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// Show error message
function showError(message) {
    hideMessages();
    errorText.textContent = message;
    errorMessage.style.display = 'block';
    
    // Scroll to error message
    errorMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// Set loading state
function setLoading(isLoading) {
    submitBtn.disabled = isLoading;
    submitText.style.display = isLoading ? 'none' : 'inline';
    submitSpinner.style.display = isLoading ? 'inline-block' : 'none';
}

// Validate all fields
function validateForm() {
    const isValid = 
        validateDestination() &&
        validateDays() &&
        validateBudget() &&
        validateTravelMode() &&
        validateTravelers() &&
        validateEmail();
    
    return isValid;
}

// Form submission handler
form.addEventListener('submit', async function(e) {
    e.preventDefault();
    
    // Hide previous messages
    hideMessages();
    
    // Validate form
    if (!validateForm()) {
        showError('Please fix the errors in the form before submitting.');
        return;
    }
    
    // Check if webhook URL is configured
    if (WEBHOOK_URL === 'YOUR_N8N_WEBHOOK_URL_HERE') {
        showError('Webhook URL is not configured. Please update the WEBHOOK_URL in script.js with your n8n webhook URL.');
        return;
    }
    
    // Prepare form data
    const formData = {
        destination: destinationInput.value.trim(),
        days: parseInt(daysInput.value),
        budget: parseFloat(budgetInput.value),
        travelMode: travelModeSelect.value,
        travelers: parseInt(travelersInput.value),
        email: emailInput.value.trim(),
        preferences: preferencesTextarea.value.trim() || null
    };
    
    // Set loading state
    setLoading(true);
    
    try {
        // Send data to n8n webhook
        const response = await fetch(WEBHOOK_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(formData)
        });
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        // Show success message
        showSuccess();
        
    } catch (error) {
        console.error('Error submitting form:', error);
        showError('Failed to submit your request. Please check your internet connection and try again. If the problem persists, make sure your n8n webhook URL is correct.');
    } finally {
        setLoading(false);
    }
});
