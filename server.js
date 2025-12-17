// const express = require('express');
// const bodyParser = require('body-parser');
// const sqlite3 = require('sqlite3').verbose();
// const cors = require('cors');
// const path = require('path');

// const app = express();

// app.use(bodyParser.json());
// app.use(cors());
// app.use(express.static(path.join(__dirname, 'public')));

// const db = new sqlite3.Database('books.db');

// // Δημιουργία του πίνακα books αν δεν υπάρχει
// db.serialize(() => {
//     db.run(`CREATE TABLE IF NOT EXISTS books (
//         id INTEGER PRIMARY KEY AUTOINCREMENT,
//         author VARCHAR(25) NOT NULL,
//         title VARCHAR(40) NOT NULL,
//         genre VARCHAR(20) NOT NULL,
//         price REAL NOT NULL
//     )`);
// });

// // Endpoint για προσθήκη βιβλίου
// app.post('/books', (req, res) => {
//     const { author, title, genre, price } = req.body;

//     if (!author || !title || !genre || isNaN(price) || price <= 0) {
//         return res.status(400).json({ success: false, message: 'Invalid input' });
//     }

//     const stmt = db.prepare('INSERT INTO books (author, title, genre, price) VALUES (?, ?, ?, ?)');
//     stmt.run(author, title, genre, price, function (err) {
//         if (err) {
//             return res.status(500).json({ success: false, message: 'Failed to add book' });
//         }
//         res.json({ success: true, message: 'Book added successfully!', id: this.lastID });
//     });
//     stmt.finalize();
// });

// // Endpoint για αναζήτηση βιβλίων
// app.get('/books/search', (req, res) => {
//     const { type, term } = req.query;

//     if (!type || !term) {
//         return res.status(400).json({ success: false, message: 'Search type and term are required' });
//     }

//     const validTypes = ['author', 'title', 'genre', 'price'];
//     if (!validTypes.includes(type)) {
//         return res.status(400).json({ success: false, message: 'Invalid search type' });
//     }

//     let query = `SELECT * FROM books WHERE ${type} LIKE ?`;
//     let searchTerm = `${term}%`;

//     if (type === 'price') {
//         query = `SELECT * FROM books WHERE ${type} = ?`;
//         searchTerm = term;
//     }

//     db.all(query, [searchTerm], (err, rows) => {
//         if (err) {
//             return res.status(500).json({ success: false, message: 'Failed to retrieve books' });
//         }
//         res.json(rows);
//     });
// });

// // Νέο endpoint για εμφάνιση όλων των βιβλίων
// app.get('/books', (req, res) => {
//     db.all('SELECT * FROM books', [], (err, rows) => {
//         if (err) {
//             return res.status(500).json({ success: false, message: 'Failed to retrieve books' });
//         }
//         res.json(rows);
//     });
// });

// app.get('/', (req, res) => {
//     res.sendFile(path.join(__dirname, 'public', 'index.html'));
// });

// app.listen(3000, () => {
//     console.log(`Server is running on http://localhost:3000`);
// });

const express = require('express');
const bodyParser = require('body-parser');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');
const path = require('path');

const app = express();

app.use(bodyParser.json());
app.use(cors());
app.use(express.static(path.join(__dirname, 'public')));

const db = new sqlite3.Database('books.db');

// Δημιουργία του πίνακα books αν δεν υπάρχει
db.serialize(() => {
    db.run(`CREATE TABLE IF NOT EXISTS books (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        author VARCHAR(25) NOT NULL,
        title VARCHAR(40) NOT NULL,
        genre VARCHAR(20) NOT NULL,
        price REAL NOT NULL
    )`);
});

// Endpoint για προσθήκη βιβλίου
app.post('/books', (req, res) => {
    const { author, title, genre, price } = req.body;

    if (!author || !title || !genre || isNaN(price) || price <= 0) {
        return res.status(400).json({ success: false, message: 'Invalid input' });
    }

    const stmt = db.prepare('INSERT INTO books (author, title, genre, price) VALUES (?, ?, ?, ?)');
    stmt.run(author, title, genre, price, function (err) {
        if (err) {
            return res.status(500).json({ success: false, message: 'Failed to add book' });
        }
        res.json({ success: true, message: 'Book added successfully!', id: this.lastID });
    });
    stmt.finalize();
});

// Endpoint για αναζήτηση βιβλίων
app.get('/books/search', (req, res) => {
    const { type, term } = req.query;

    if (!type || !term) {
        return res.status(400).json({ success: false, message: 'Search type and term are required' });
    }

    const validTypes = ['author', 'title', 'genre', 'price'];
    if (!validTypes.includes(type)) {
        return res.status(400).json({ success: false, message: 'Invalid search type' });
    }

    let query = `SELECT * FROM books WHERE ${type} LIKE ?`;
    let searchTerm = `${term}%`;

    if (type === 'price') {
        query = `SELECT * FROM books WHERE ${type} = ?`;
        searchTerm = term;
    }

    db.all(query, [searchTerm], (err, rows) => {
        if (err) {
            return res.status(500).json({ success: false, message: 'Failed to retrieve books' });
        }
        res.json(rows);
    });
});

// Νέο endpoint για αναζήτηση βιβλίων με βάση το keyword στον τίτλο
app.get('/books/:keyword', (req, res) => {
    const { keyword } = req.params;

    db.all('SELECT * FROM books WHERE title LIKE ?', [`%${keyword}%`], (err, rows) => {
        if (err) {
            return res.status(500).json({ success: false, message: 'Failed to retrieve books' });
        }
        res.json(rows);
    });
});

// Νέο endpoint για εμφάνιση όλων των βιβλίων
app.get('/books', (req, res) => {
    db.all('SELECT * FROM books', [], (err, rows) => {
        if (err) {
            return res.status(500).json({ success: false, message: 'Failed to retrieve books' });
        }
        res.json(rows);
    });
});

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(3000, () => {
    console.log(`Server is running on http://localhost:3000`);
});
