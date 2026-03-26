const express = require('express');
const router = express.Router();
const db = require('../middleware/db');
const authMiddleware = require('../middleware/auth');

router.use(authMiddleware);

// GET /api/users/me — Perfil do usuário logado
router.get('/me', async (req, res) => {
  try {
    const [rows] = await db.query(
      'SELECT id, name, email, avatar_url, plan, created_at FROM users WHERE id = ?',
      [req.userId]
    );
    if (rows.length === 0) return res.status(404).json({ error: 'Usuário não encontrado' });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: 'Erro ao buscar perfil' });
  }
});

// PUT /api/users/me — Atualizar nome/avatar
router.put('/me', async (req, res) => {
  const { name, avatar_url } = req.body;
  try {
    await db.query(
      'UPDATE users SET name = COALESCE(?, name), avatar_url = COALESCE(?, avatar_url) WHERE id = ?',
      [name, avatar_url, req.userId]
    );
    res.json({ message: 'Perfil atualizado' });
  } catch (err) {
    res.status(500).json({ error: 'Erro ao atualizar perfil' });
  }
});

module.exports = router;
