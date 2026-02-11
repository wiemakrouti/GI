// Backend Server for TheSwitchers.org Clone
// Node.js + Express

const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// ==========================
// MIDDLEWARE
// ==========================
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// 👉 SERVE FRONTEND FILES
app.use(express.static(path.join(__dirname, 'public')));

// 👉 HOME PAGE (IMPORTANT)
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// ==========================
// IN-MEMORY DATA
// ==========================
let users = [];
let contactMessages = [];
let entrepreneurs = [];

// ==========================
// AUTH ROUTES
// ==========================
app.post('/api/auth/register', (req, res) => {
    const { name, email, password, userType } = req.body;

    if (!name || !email || !password || !userType) {
        return res.status(400).json({
            success: false,
            message: 'Tous les champs sont requis'
        });
    }

    const existingUser = users.find(u => u.email === email);
    if (existingUser) {
        return res.status(400).json({
            success: false,
            message: 'Cet email est déjà enregistré'
        });
    }

    const newUser = {
        id: users.length + 1,
        name,
        email,
        password,
        userType,
        createdAt: new Date()
    };

    users.push(newUser);

    res.status(201).json({
        success: true,
        message: 'Inscription réussie',
        user: {
            id: newUser.id,
            name: newUser.name,
            email: newUser.email,
            userType: newUser.userType
        }
    });
});

app.post('/api/auth/login', (req, res) => {
    const { email, password } = req.body;

    const user = users.find(u => u.email === email && u.password === password);

    if (!user) {
        return res.status(401).json({
            success: false,
            message: 'Email ou mot de passe incorrect'
        });
    }

    res.json({
        success: true,
        message: 'Connexion réussie',
        user: {
            id: user.id,
            name: user.name,
            email: user.email,
            userType: user.userType
        }
    });
});

// ==========================
// ENTREPRENEURS
// ==========================
app.post('/api/entrepreneurs', (req, res) => {
    const entrepreneur = {
        id: entrepreneurs.length + 1,
        ...req.body,
        createdAt: new Date()
    };

    entrepreneurs.push(entrepreneur);

    res.status(201).json({
        success: true,
        entrepreneur
    });
});

app.get('/api/entrepreneurs', (req, res) => {
    res.json({
        success: true,
        entrepreneurs
    });
});

// ==========================
// OTHER API ROUTES (UNCHANGED)
// ==========================
app.get('/api/toolbox', (req, res) => {
    res.json({ success: true, resources: [] });
});

app.get('/api/statistics', (req, res) => {
    res.json({
        success: true,
        stats: {
            entrepreneurs: 3747,
            womenPercentage: 43,
            satisfactionRate: 85
        }
    });
});

app.get('/api/funding', (req, res) => {
    res.json({ success: true, opportunities: [] });
});

app.get('/api/community', (req, res) => {
    res.json({ success: true, members: entrepreneurs });
});

// ==========================
// 404 HANDLER (LAST)
// ==========================
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Route non trouvée'
    });
});

// ==========================
// START SERVER
// ==========================
app.listen(PORT, () => {
    console.log(`🚀 Serveur démarré sur le port ${PORT}`);
    console.log(`📍 URL: http://localhost:${PORT}`);
});


