const express = require('express');
const cors = require('cors');
const fs = require('fs').promises;
const path = require('path');

const app = express();
const DATA_PATH = path.join(__dirname, 'data', 'responses.json');


app.use((req, res, next) => {
    const timestamp = new Date().toISOString();
    console.log(`[${timestamp}] ${req.method} ${req.url}`);
    next();
});


app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

async function readData() {
    try {
        const data = await fs.readFile(DATA_PATH, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        if (error.code === 'ENOENT') {
            await fs.writeFile(DATA_PATH, JSON.stringify([]));
            return [];
        }
        throw error;
    }
}


app.post('/api/responses', async (req, res) => {
    try {
        const { fullName, email, colorPreference, features, platformUsed, rating } = req.body;

        // Backend Validation
        if (!fullName || !email || !colorPreference || !rating) {
            return res.status(400).json({ error: 'Missing required fields' });
        }

        const responses = await readData();
        const newResponse = {
            id: Date.now(),
            fullName,
            email,
            colorPreference,
            features: features || [],
            platformUsed,
            rating: parseInt(rating),
            submittedAt: new Date().toISOString()
        };

        responses.push(newResponse);
        await fs.writeFile(DATA_PATH, JSON.stringify(responses, null, 2));

        console.log(`✅ Survey Saved from: ${fullName} (${email})`);
        res.status(201).json({ message: 'Response saved successfully!', data: newResponse });
    } catch (error) {
        console.error('Error saving response:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});


app.get('/api/responses', async (req, res) => {
    try {
        const responses = await readData();
        res.json(responses);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch responses' });
    }
});


app.get('/api/analytics', async (req, res) => {
    try {
        const responses = await readData();

        const analytics = {
            totalSubmissions: responses.length,
            colorDistribution: {},
            featureCounts: {},
            ratingDistribution: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 },
            platformDistribution: {}
        };

        responses.forEach(resp => {

            analytics.colorDistribution[resp.colorPreference] = (analytics.colorDistribution[resp.colorPreference] || 0) + 1;


            if (Array.isArray(resp.features)) {
                resp.features.forEach(f => {
                    analytics.featureCounts[f] = (analytics.featureCounts[f] || 0) + 1;
                });
            }


            analytics.platformDistribution[resp.platformUsed] = (analytics.platformDistribution[resp.platformUsed] || 0) + 1;


            if (analytics.ratingDistribution[resp.rating] !== undefined) {
                analytics.ratingDistribution[resp.rating]++;
            }
        });

        res.json(analytics);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch analytics' });
    }
});

module.exports = app;