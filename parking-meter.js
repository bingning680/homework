// ===========================
// CONFIGURATION
// Edit these values to customize behavior
// ===========================

const CONFIG = {
    hourlyRate: 2.00,           // Price per hour in dollars
    zone: '123',                // Parking zone number
    maxPlateLength: 10,         // Maximum license plate characters
    minPlateLength: 3,          // Minimum license plate characters
};

// ===========================
// STATE MANAGEMENT
// ===========================

let appState = {
    currentScreen: 'startScreen',
    currentStep: 1,
    licensePlate: '',
    selectedMinutes: 0,
    selectedPrice: 0,
    largeTextMode: false,
};

// ===========================
// INITIALIZATION
// ===========================

document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    // Initialize first screen
    updateProgressBar(1);
    
    // Make start screen tappable anywhere
    const startScreen = document.getElementById('startScreen');
    if (startScreen) {
        startScreen.addEventListener('click', function(e) {
            // Only trigger if we're on the start screen and it's active
            if (startScreen.classList.contains('active')) {
                goToScreen('plateScreen', 2);
            }
        });
    }
}

// ===========================
// SCREEN NAVIGATION
// ===========================

function goToScreen(screenId, step) {
    // Validation before moving forward
    if (screenId === 'timeScreen' && appState.licensePlate.length < CONFIG.minPlateLength) {
        alert('Please enter a valid license plate');
        return;
    }
    
    if (screenId === 'reviewScreen' && appState.selectedMinutes === 0) {
        alert('Please select a parking time');
        return;
    }
    
    // Hide all screens
    const screens = document.querySelectorAll('.screen');
    screens.forEach(screen => screen.classList.remove('active'));
    
    // Show target screen
    const targetScreen = document.getElementById(screenId);
    if (targetScreen) {
        targetScreen.classList.add('active');
        appState.currentScreen = screenId;
        appState.currentStep = step;
        updateProgressBar(step);
        
        // Update review screen if navigating to it
        if (screenId === 'reviewScreen') {
            updateReviewScreen();
        }
        
        // Update payment screen if navigating to it
        if (screenId === 'paymentScreen') {
            updatePaymentScreen();
        }
    }
}

function updateProgressBar(step) {
    const steps = document.querySelectorAll('.progress-step');
    steps.forEach((stepEl, index) => {
        const stepNumber = index + 1;
        stepEl.classList.remove('active', 'completed');
        
        if (stepNumber === step) {
            stepEl.classList.add('active');
        } else if (stepNumber < step) {
            stepEl.classList.add('completed');
        }
    });
}

// ===========================
// LICENSE PLATE ENTRY
// ===========================

function addChar(char) {
    if (appState.licensePlate.length < CONFIG.maxPlateLength) {
        appState.licensePlate += char;
        updatePlateDisplay();
        validatePlateInput();
    }
}

function deleteLast() {
    if (appState.licensePlate.length > 0) {
        appState.licensePlate = appState.licensePlate.slice(0, -1);
        updatePlateDisplay();
        validatePlateInput();
    }
}

function updatePlateDisplay() {
    const display = document.getElementById('plateInput');
    if (display) {
        const plate = appState.licensePlate;
        const remaining = CONFIG.maxPlateLength - plate.length;
        const underscores = '_'.repeat(remaining);
        display.textContent = plate + underscores;
    }
}

function validatePlateInput() {
    const nextBtn = document.getElementById('plateNextBtn');
    if (nextBtn) {
        const isValid = appState.licensePlate.length >= CONFIG.minPlateLength;
        nextBtn.disabled = !isValid;
    }
}

// ===========================
// TIME SELECTION
// ===========================

function selectTime(minutes, price) {
    appState.selectedMinutes = minutes;
    appState.selectedPrice = price;
    
    // Update UI
    updateTimeDisplay();
    updateTimeButtons();
    
    // Enable next button
    const nextBtn = document.getElementById('timeNextBtn');
    if (nextBtn) {
        nextBtn.disabled = false;
    }
}

function updateTimeDisplay() {
    const timeDisplay = document.getElementById('selectedTime');
    const costDisplay = document.getElementById('totalCost');
    
    if (timeDisplay) {
        const hours = Math.floor(appState.selectedMinutes / 60);
        const mins = appState.selectedMinutes % 60;
        
        let timeText = '';
        if (hours > 0) {
            timeText += hours + ' HR';
            if (hours > 1) timeText += 'S';
        }
        if (mins > 0) {
            if (hours > 0) timeText += ' ';
            timeText += mins + ' MIN';
        }
        
        timeDisplay.textContent = timeText || '--';
    }
    
    if (costDisplay) {
        costDisplay.textContent = '$' + appState.selectedPrice.toFixed(2);
    }
}

function updateTimeButtons() {
    const buttons = document.querySelectorAll('.time-btn');
    buttons.forEach(btn => {
        btn.classList.remove('selected');
    });
    
    // Find and highlight selected button
    buttons.forEach(btn => {
        const btnText = btn.querySelector('.time-value').textContent;
        const btnMinutes = parseTimeText(btnText);
        if (btnMinutes === appState.selectedMinutes) {
            btn.classList.add('selected');
        }
    });
}

function parseTimeText(text) {
    // Parse "15 min", "1 hour", "2 hours" etc.
    if (text.includes('hour')) {
        const hours = parseInt(text);
        return hours * 60;
    } else {
        return parseInt(text);
    }
}

// ===========================
// REVIEW SCREEN
// ===========================

function updateReviewScreen() {
    const plateEl = document.getElementById('reviewPlate');
    const timeEl = document.getElementById('reviewTime');
    const totalEl = document.getElementById('reviewTotal');
    
    if (plateEl) {
        plateEl.textContent = appState.licensePlate;
    }
    
    if (timeEl) {
        const hours = Math.floor(appState.selectedMinutes / 60);
        const mins = appState.selectedMinutes % 60;
        
        let timeText = '';
        if (hours > 0) {
            timeText += hours + ' HR';
            if (hours > 1) timeText += 'S';
        }
        if (mins > 0) {
            if (hours > 0) timeText += ' ';
            timeText += mins + ' MIN';
        }
        
        timeEl.textContent = timeText;
    }
    
    if (totalEl) {
        totalEl.textContent = '$' + appState.selectedPrice.toFixed(2);
    }
}

// ===========================
// PAYMENT SCREEN
// ===========================

function updatePaymentScreen() {
    const amountEl = document.getElementById('paymentAmount');
    const plateEl = document.getElementById('paymentPlate');
    const timeEl = document.getElementById('paymentTime');
    
    if (amountEl) {
        amountEl.textContent = '$' + appState.selectedPrice.toFixed(2);
    }
    
    if (plateEl) {
        plateEl.textContent = appState.licensePlate;
    }
    
    if (timeEl) {
        const hours = Math.floor(appState.selectedMinutes / 60);
        const mins = appState.selectedMinutes % 60;
        
        let timeText = '';
        if (hours > 0) {
            timeText += hours + ' HR';
            if (hours > 1) timeText += 'S';
        }
        if (mins > 0) {
            if (hours > 0) timeText += ' ';
            timeText += mins + ' MIN';
        }
        
        timeEl.textContent = timeText;
    }
}

function processPayment(method) {
    // Simulate payment processing
    console.log('Processing payment via:', method);
    
    // Show confirmation screen
    setTimeout(() => {
        updateConfirmationScreen();
        goToScreen('confirmationScreen', 5);
    }, 500);
}

// ===========================
// CONFIRMATION SCREEN
// ===========================

function updateConfirmationScreen() {
    const plateEl = document.getElementById('confirmPlate');
    const expiryEl = document.getElementById('confirmExpiry');
    
    if (plateEl) {
        plateEl.textContent = appState.licensePlate;
    }
    
    if (expiryEl) {
        const now = new Date();
        const expiry = new Date(now.getTime() + appState.selectedMinutes * 60000);
        const hours = expiry.getHours();
        const minutes = expiry.getMinutes();
        const ampm = hours >= 12 ? 'PM' : 'AM';
        const displayHours = hours % 12 || 12;
        const displayMinutes = minutes.toString().padStart(2, '0');
        
        expiryEl.textContent = displayHours + ':' + displayMinutes + ' ' + ampm;
    }
}

// ===========================
// RESET
// ===========================

function resetMeter() {
    // Reset state
    appState = {
        currentScreen: 'startScreen',
        currentStep: 1,
        licensePlate: '',
        selectedMinutes: 0,
        selectedPrice: 0,
    };
    
    // Reset displays
    updatePlateDisplay();
    updateTimeDisplay();
    
    // Go to start screen
    goToScreen('startScreen', 1);
}

// ===========================
// UTILITY FUNCTIONS
// ===========================

function calculatePrice(minutes) {
    const hours = minutes / 60;
    return hours * CONFIG.hourlyRate;
}

// ===========================
// KEYBOARD SUPPORT (Optional Enhancement)
// ===========================

document.addEventListener('keydown', function(e) {
    // Only handle keyboard input on plate screen
    if (appState.currentScreen !== 'plateScreen') return;
    
    // Handle alphanumeric keys
    if (/^[A-Z0-9]$/i.test(e.key)) {
        addChar(e.key.toUpperCase());
        e.preventDefault();
    }
    
    // Handle backspace
    if (e.key === 'Backspace') {
        deleteLast();
        e.preventDefault();
    }
    
    // Handle enter to continue
    if (e.key === 'Enter' && appState.licensePlate.length >= CONFIG.minPlateLength) {
        goToScreen('timeScreen', 3);
        e.preventDefault();
    }
});
