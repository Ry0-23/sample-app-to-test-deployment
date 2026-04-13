const express = require('express');
const path = require('path');

const app = express();

// REQUIREMENT: Dynamic Porting
// Binds to process.env.PORT if available, otherwise defaults to 3000
const PORT = process.env.PORT || 3000;

// REQUIREMENT: Production Structure
// Serve the static frontend files directly from the top-level 'public' directory
app.use(express.static(path.join(__dirname, 'public')));

// REQUIREMENT: API Route
// This route simulates a backend API that the frontend can fetch
app.get('/api/data', (req, res) => {
    // Generate randomized mock telemetry to make the dashboard feel alive
    const mockTelemetry = {
        cpuUsage: (Math.random() * 30 + 15).toFixed(1) + '%',
        memoryUsage: (Math.random() * 4 + 2).toFixed(1) + ' GB / 8 GB',
        activeConnections: Math.floor(Math.random() * 200) + 50,
        status: 'Online',
        uptime: '22d 4h 12m'
    };
    
    res.json(mockTelemetry);
});

// Fallback to route any unrecognized paths to the main frontend app (SPA pattern)
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server successfully started.`);
    console.log(`Process running on port: ${PORT}`);
    console.log(`http://localhost:${PORT}`);
});
