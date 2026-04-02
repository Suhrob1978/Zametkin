const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const path = require('path');  // ← ДОБАВИТЬ ЭТУ СТРОКУ

const app = express();
app.use(cors());
app.use(express.json());

// РАЗДАЧА СТАТИЧЕСКИХ ФАЙЛОВ (HTML, CSS, JS)
app.use(express.static(__dirname));  // ← ДОБАВИТЬ ЭТУ СТРОКУ

// Подключение к MySQL
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'root',  // ← твой пароль
    database: 'notes_db'
});

db.connect(err => {
    if (err) throw err;
    console.log('✅ MySQL подключена');
});

// Получить все заметки
app.get('/api/notes', (req, res) => {
    db.query('SELECT * FROM notes ORDER BY created_at DESC', (err, results) => {
        if (err) throw err;
        res.json(results);
    });
});

// Добавить заметку
app.post('/api/notes', (req, res) => {
    const { text } = req.body;
    db.query('INSERT INTO notes (text) VALUES (?)', [text], (err, result) => {
        if (err) throw err;
        res.json({ id: result.insertId, text });
    });
});

// Удалить заметку
app.delete('/api/notes/:id', (req, res) => {
    db.query('DELETE FROM notes WHERE id = ?', [req.params.id], (err) => {
        if (err) throw err;
        res.json({ success: true });
    });
});

app.listen(3000, () => {
    console.log('🚀 Сервер запущен: http://localhost:3000');
});