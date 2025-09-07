const express = require('express');
const bodyParser = require('body-parser');
const sqlite3 = require('sqlite3').verbose();

const app = express();
const port = process.env.PORT || 3000;

// Configurar middleware
app.use(bodyParser.json());
app.use(express.static('public')); // Carpeta donde se encuentra tu archivo HTML

// Conectar a la base de datos SQLite
let db = new sqlite3.Database('basededatos.sqlite', (err) => {
    if (err) {
        console.error('Error al conectar con la base de datos:', err);
    } else {
        console.log('Conectado a la base de datos SQLite.');
        db.run(`CREATE TABLE IF NOT EXISTS responses (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            username TEXT,
            age INTEGER,
            usergroup TEXT,
            school TEXT,
            correctCount INTEGER,
            incorrectCount INTEGER,
            correctAnswers TEXT,
            incorrectAnswers TEXT
        )`);
    }
});

// Guardar los resultados de la prueba de diagnóstico en la base de datos
app.post('/save', (req, res) => {
    const userData = req.body;

    db.run(`INSERT INTO responses (username, age, usergroup, school, correctCount, incorrectCount, correctAnswers, incorrectAnswers) 
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
            [userData.username, userData.age, userData.group, userData.school, userData.correctCount, userData.incorrectCount, userData.correctAnswers, userData.incorrectAnswers],
            (err) => {
                if (err) {
                    res.status(500).json({ error: err.message });
                } else {
                    res.json(userData);
                }
            });
});

app.listen(port, () => {
    console.log(`Servidor corriendo en el puerto ${port}`);
});
