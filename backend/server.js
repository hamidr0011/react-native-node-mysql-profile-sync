const express = require('express');
const cors = require('cors');
const mysql = require('mysql2/promise');
const app = express();
app.use(cors());
app.use(express.json());

const PORT = 5007;
const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'task_07_social_profile_edit',
});

app.get('/profile/:id', async (req, res) => {
  const [rows] = await pool.query('SELECT id, name, email, phone FROM users WHERE id = ?', [req.params.id]);
  res.json(rows[0] || null);
});

app.put('/profile/:id', async (req, res) => {
  const { name, email, phone } = req.body;
  await pool.query('UPDATE users SET name=?, email=?, phone=? WHERE id=?', [name, email, phone, req.params.id]);
  res.json({ message: 'updated' });
});

app.listen(PORT, () => console.log(`Task 7 API running on ${PORT}`));



