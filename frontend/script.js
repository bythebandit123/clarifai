// ============================================
// CONFIGURATION
// ============================================
const BACKEND_URL = 'http://127.0.0.1:5000/enhance';


// ============================================
// WAIT FOR PAGE TO LOAD
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});


// ============================================
// INITIALIZE APPLICATION
// ============================================
function initializeApp() {
    const elements = getElements();
    setupEventListeners(elements);
}


// ============================================
// GET HTML ELEMENTS
// ============================================
function getElements() {
    return {
        input: document.getElementById('input'),
        count: document.getElementById('count'),
        enhanceBtn: document.getElementById('enhanceBtn'),
        clearBtn: document.getElementById('clearBtn'),
        status: document.getElementById('status'),
        output: document.getElementById('output'),
        result: document.getElementById('result'),
        copyBtn: document.getElementById('copyBtn')
    };
}


// ============================================
// SETUP EVENT LISTENERS
// ============================================
function setupEventListeners(elements) {
    // Update character count as user types
    elements.input.addEventListener('input', function() {
        updateCharacterCount(elements);
    });

    // Clear button - reset everything
    elements.clearBtn.addEventListener('click', function() {
        clearAll(elements);
    });

    // Enhance button - send to backend
    elements.enhanceBtn.addEventListener('click', function() {
        handleEnhance(elements);
    });

    // Copy button - copy result to clipboard
    elements.copyBtn.addEventListener('click', function() {
        copyToClipboard(elements);
    });

    // Keyboard shortcut: Ctrl+Enter to enhance
    elements.input.addEventListener('keydown', function(event) {
        if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') {
            event.preventDefault();
            elements.enhanceBtn.click();
        }
    });
}


// ============================================
// FRONTEND FUNCTIONS
// ============================================

// Update the character counter
function updateCharacterCount(elements) {
    const length = elements.input.value.length;
    elements.count.textContent = length;
}

// Clear all inputs and outputs
function clearAll(elements) {
    elements.input.value = '';
    elements.count.textContent = '0';
    elements.output.classList.remove('active');
    hideStatus(elements);
}

// Show status message (loading, error, etc.)
function showStatus(elements, type, message) {
    elements.status.className = `status active ${type}`;
    
    if (type === 'loading') {
        elements.status.innerHTML = `
            <div class="spinner"></div>
            <span>${message}</span>
        `;
    } else {
        elements.status.innerHTML = `<span>${message}</span>`;
    }
}

// Hide status message
function hideStatus(elements) {
    elements.status.classList.remove('active');
}

// Display the enhanced result
function displayResult(elements, enhancedText) {
    elements.result.textContent = enhancedText;
    elements.output.classList.add('active');
}

// Copy result to clipboard
async function copyToClipboard(elements) {
    try {
        await navigator.clipboard.writeText(elements.result.textContent);
        
        // Show "Copied" feedback
        elements.copyBtn.textContent = 'Copied';
        elements.copyBtn.classList.add('copied');
        
        // Reset button after 1.5 seconds
        setTimeout(function() {
            elements.copyBtn.textContent = 'Copy';
            copyBtn.classList.remove('copied');
        }, 1500);
        
    } catch (error) {
        console.error('Failed to copy:', error);
    }
}


// ============================================
// MAIN ENHANCE FUNCTION
// ============================================
async function handleEnhance(elements) {
    // Get user input
    const userPrompt = elements.input.value.trim();

    // Validate input
    if (!userPrompt) {
        showStatus(elements, 'error', 'Please enter some text');
        return;
    }

    if (userPrompt.length < 3) {
        showStatus(elements, 'error', 'Input is too short (minimum 3 characters)');
        return;
    }

    // Prepare UI for loading
    hideStatus(elements);
    elements.output.classList.remove('active');
    elements.enhanceBtn.disabled = true;
    showStatus(elements, 'loading', 'Processing...');

    try {
        // Call backend to enhance the prompt
        const enhancedPrompt = await callBackend(userPrompt);
        
        // Display the result
        displayResult(elements, enhancedPrompt);
        hideStatus(elements);
        
    } catch (error) {
        // Show error message
        showStatus(elements, 'error', 'Failed to enhance prompt');
        console.error('Enhancement error:', error);
        
    } finally {
        // Re-enable the button
        elements.enhanceBtn.disabled = false;
    }
}


// ============================================
// BACKEND COMMUNICATION
// ============================================

/**
 * Send prompt to backend and get enhanced version
 * @param {string} userPrompt - The original prompt from user
 * @returns {Promise<string>} - The enhanced prompt from backend
 */
async function callBackend(userPrompt) {
    // Send POST request to Flask backend
    const response = await fetch(BACKEND_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            prompt: userPrompt
        })
    });

    // Check if request was successful
    if (!response.ok) {
        throw new Error(`Server error: ${response.status}`);
    }

    // Parse JSON response
    const data = await response.json();
    
    // Return the enhanced prompt
    return data.enhanced_prompt;
}