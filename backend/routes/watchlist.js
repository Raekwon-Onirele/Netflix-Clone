const express = require('express');
const router = express.Router();
const db = require('../middleware/db');
const authMiddleware = require('../middleware/auth');

// Todas as rotas exigem autenticação
router.use(authMiddleware);

// GET /api/watchlist — Minha lista
router.get('/', async (req, res) => {
  try {
    const [rows] = await db.query(
      `SELECT m.* FROM movies m
       INNER JOIN watchlist w ON m.id = w.movie_id
       WHERE w.user_id = ?
       ORDER BY w.added_at DESC`,
      [req.userId]
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: 'Erro ao buscar lista' });
  }
});

// POST /api/watchlist/:movieId — Adicionar à lista
router.post('/:movieId', async (req, res) => {
  try {
    await db.query(
      'INSERT IGNORE INTO watchlist (user_id, movie_id) VALUES (?, ?)',
      [req.userId, req.params.movieId]
    );
    res.status(201).json({ message: 'Adicionado à lista' });
  } catch (err) {
    res.status(500).json({ error: 'Erro ao adicionar' });
  }
});

// DELETE /api/watchlist/:movieId — Remover da lista
router.delete('/:movieId', async (req, res) => {
  try {
    await db.query(
      'DELETE FROM watchlist WHERE user_id = ? AND movie_id = ?',
      [req.userId, req.params.movieId]
    );
    res.json({ message: 'Removido da lista' });
  } catch (err) {
    res.status(500).json({ error: 'Erro ao remover' });
  }
});

module.exports = router;
