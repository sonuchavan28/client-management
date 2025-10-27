import express from 'express';
import cors from 'cors';
import mysql from 'mysql2';
import bodyParser from 'body-parser';

const app = express();
app.use(cors());
app.use(bodyParser.json());

// ✅ MySQL connection
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'root',
  database: 'client_management'
});

db.connect(err => {
  if (err) throw err;
  console.log('✅ MySQL Connected');
});

// 🧑 GET all clients
app.get('/clients', (req, res) => {
  db.query('SELECT * FROM clients', (err, results) => {
    if (err) throw err;
    res.send(results);
  });
});

// 🧩 GET all projects
app.get('/projects', (req, res) => {
  db.query(
    `SELECT projects.*, clients.name AS client_name
     FROM projects JOIN clients ON projects.client_id = clients.client_id`,
    (err, results) => {
      if (err) throw err;
      res.send(results);
    }
  );
});

// 🗓 GET all meetings
app.get('/meetings', (req, res) => {
  db.query(
    `SELECT meetings.*, clients.name AS client_name, projects.project_name
     FROM meetings
     JOIN clients ON meetings.client_id = clients.client_id
     JOIN projects ON meetings.project_id = projects.project_id`,
    (err, results) => {
      if (err) throw err;
      res.send(results);
    }
  );
});

// 🖼 GET all portfolios
app.get('/portfolios', (req, res) => {
  db.query(
    `SELECT portfolios.*, clients.name AS client_name
     FROM portfolios
     JOIN clients ON portfolios.client_id = clients.client_id`,
    (err, results) => {
      if (err) throw err;
      res.send(results);
    }
  );
});

app.listen(3000, () => console.log('🚀 Server running on http://localhost:3000'));
