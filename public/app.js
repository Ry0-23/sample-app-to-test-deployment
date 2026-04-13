/**
 * REQUIREMENT: API Logic
 * The frontend fetches data effortlessly using the relative path `/api/data`.
 * This cleanly solves environment variables locally vs. deployed, because the backend serves the frontend!
 */
const API_URL = '/api/data';

/**
 * Fetch telemetry data from the Express backend
 */
async function fetchTelemetry() {
    try {
        const response = await fetch(API_URL);
        
        if (!response.ok) {
            throw new Error(`Server returned status: ${response.status}`);
        }
        
        const data = await response.json();
        updateUI(data, true);
    } catch (error) {
        console.error('Telemetry fetch failed:', error);
        handleSystemError();
    }
}

/**
 * Update UI DOM elements with new data and a subtle fading micro-animation
 */
function updateUI(data, animate) {
    const idsToUpdate = {
        'val-cpu': data.cpuUsage,
        'val-mem': data.memoryUsage,
        'val-net': data.activeConnections,
        'val-uptime': data.uptime
    };

    // Update standard metrics
    for (const [id, value] of Object.entries(idsToUpdate)) {
        updateElementWithFade(id, value, animate);
    }

    // Update status indicator specifically
    const statusEl = document.getElementById('val-status');
    updateElementWithFade('val-status', data.status, animate);
    
    // Ensure good status styling
    statusEl.classList.remove('status-error');
    statusEl.classList.add('status-good');
    
    // Restore pulse color if it was an error before
    document.querySelector('.pulse-dot').style.backgroundColor = 'var(--color-success)';
    document.querySelector('.pulse-dot').style.boxShadow = '0 0 12px var(--color-success-glow)';
}

/**
 * Handle UI styling when connection to EC2 backend fails
 */
function handleSystemError() {
    const errorText = 'Connection Lost';
    
    updateElementWithFade('val-status', errorText, true);
    updateElementWithFade('val-cpu', 'ERR', true);
    updateElementWithFade('val-mem', 'ERR', true);
    updateElementWithFade('val-net', 'ERR', true);

    const statusEl = document.getElementById('val-status');
    statusEl.classList.remove('status-good');
    statusEl.classList.add('status-error');

    // Change pulse to red
    document.querySelector('.pulse-dot').style.backgroundColor = 'var(--color-error)';
    document.querySelector('.pulse-dot').style.boxShadow = '0 0 12px rgba(239, 68, 68, 0.4)';
}

/**
 * Helper to execute a quick opacity fade micro-animation when value changes
 */
function updateElementWithFade(elementId, text, shouldAnimate) {
    const el = document.getElementById(elementId);
    
    if (shouldAnimate && el.textContent !== String(text)) {
        el.style.opacity = '0.3';
        
        setTimeout(() => {
            el.textContent = text;
            el.style.opacity = '1';
        }, 150);
    } else {
        el.textContent = text;
    }
}

// ----- Initialization -----

// Fetch immediately on load
fetchTelemetry();

// Poll every 3 seconds to emulate real-time server connections
setInterval(fetchTelemetry, 3000);
