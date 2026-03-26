const express = require('express');
const router = express.Router();
const db = require('../middleware/db');
const authMiddleware = require('../middleware/auth');

// GET /api/movies — Lista todos com filtro opcional
router.get('/', async (req, res) => {
  const { genre, type, search, limit = 20, offset = 0 } = req.query;

  let query = `
    SELECT m.*, GROUP_CONCAT(g.name ORDER BY g.name SEPARATOR ', ') AS genres
    FROM movies m
    LEFT JOIN movie_genres mg ON m.id = mg.movie_id
    LEFT JOIN genres g ON mg.genre_id = g.id
    WHERE 1=1
  `;
  const params = [];

  if (type) { query += ' AND m.type = ?'; params.push(type); }
  if (search) { query += ' AND m.title LIKE ?'; params.push(`%${search}%`); }
  if (genre) {
    query += ' AND EXISTS (SELECT 1 FROM movie_genres mg2 JOIN genres g2 ON mg2.genre_id = g2.id WHERE mg2.movie_id = m.id AND g2.slug = ?)';
    params.push(genre);
  }

  query += ' GROUP BY m.id ORDER BY m.rating DESC LIMIT ? OFFSET ?';
  params.push(Number(limit), Number(offset));

  try {
    const [rows] = await db.query(query, params);
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao buscar filmes' });
  }
});

// GET /api/movies/featured — Filmes em destaque (banner hero)
router.get('/featured', async (req, res) => {
  try {
    const [rows] = await db.query(
      'SELECT * FROM movies WHERE is_featured = TRUE ORDER BY RAND() LIMIT 1'
    );
    res.json(rows[0] || null);
  } catch (err) {
    res.status(500).json({ error: 'Erro ao buscar destaque' });
  }
});

// GET /api/movies/genres — Lista gêneros disponíveis
router.get('/genres', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM genres ORDER BY name');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: 'Erro ao buscar gêneros' });
  }
});

// GET /api/movies/:id — Detalhes de um filme
router.get('/:id', async (req, res) => {
  try {
    const [rows] = await db.query(
      `SELECT m.*, GROUP_CONCAT(g.name SEPARATOR ', ') AS genres
       FROM movies m
       LEFT JOIN movie_genres mg ON m.id = mg.movie_id
       LEFT JOIN genres g ON mg.genre_id = g.id
       WHERE m.id = ?
       GROUP BY m.id`,
      [req.params.id]
    );
    if (rows.length === 0) return res.status(404).json({ error: 'Não encontrado' });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: 'Erro ao buscar filme' });
  }
});

module.exports = router;
