const express = require('express');
const jwt = require('jsonwebtoken');
const app = express();
const path = require('path');
//const cors = require('cors');

//app.use(cors())
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

const secretKey = 'my_secret_key'; // Replace with your secret key
const user = {
    id: 1,
    username: "admin",
    password: "123"
}

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'login.html'));
});

app.post('/login', (req, res) => {
    const { username, password } = req.body;
    //     console.log(req.body);
    //     res.json({
    //         message: "Login successful",
    //     });

    if (username === user.username && password === user.password) {
        const token = jwt.sign({ id: user.id, username: user.username }, secretKey, { expiresIn: '1h' });
        res.json({
            message: "Login successful",
            token: token
        });

    }
    else {
        res.status(401).json({
            message: "Invalid username or password"
        });

    }

});

const authenticateToken= (req, res, next) => {
    const token = req.headers['authorization']?.split(' ')[1];
    console.log(token);
    if (!token) return res.sendStatus(401);

    jwt.verify(token, secretKey, (err, user) => {
        if (err) return res.sendStatus(403);
        req.user = user;
        next();
    });
};

app.get('/dashboard.html', authenticateToken, (req, res) => {
    res.sendFile(path.join(__dirname, 'dashbo ard.html'));
});

app.get('/dashboard', authenticateToken, (req, res) => {
    res.json({  
        message: "Welcome to the dashboard ${req.user.username}",
        user: req.user
    });
});

app.listen(3000, () => {
    console.log("server started");
});