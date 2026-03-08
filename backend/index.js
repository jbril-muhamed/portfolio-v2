const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// API Heartbeat Endpoint
app.get('/api/health', (req, res) => {
    res.json({
        status: 'Online',
        latency: '24ms',
        timestamp: new Date().toISOString()
    });
});

// Contact Form Endpoint
app.post('/api/contact', (req, res) => {
    const { email, message } = req.body;

    // Simulate database/email operation
    console.log(`Received message from ${email}: ${message}`);

    setTimeout(() => {
        res.status(200).json({ success: true, message: "Message received by the system." });
    }, 1000);
});

app.listen(PORT, () => {
    console.log(`Server Initialized on Port ${PORT}`);
});
