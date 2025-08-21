const express = require('express');
const passport = require('passport');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const router = express.Router();

/**
 * @swagger
 * /api/auth/google:
 *   get:
 *     summary: Autenticação com Google OAuth
 *     description: Inicia o processo de autenticação com Google OAuth
 *     tags: [Authentication]
 *     responses:
 *       302:
 *         description: Redirecionamento para a página de autenticação do Google
 */
router.get(
  '/google',
  passport.authenticate('google', { scope: ['profile', 'email'] })
);

/**
 * @swagger
 * /api/auth/google/callback:
 *   get:
 *     summary: Callback da autenticação Google
 *     description: Callback do Google OAuth que processa a autenticação e redireciona com token
 *     tags: [Authentication]
 *     responses:
 *       302:
 *         description: Redirecionamento para o frontend com token JWT
 *       401:
 *         description: Falha na autenticação
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.get(
  '/google/callback',
  passport.authenticate('google', { failureRedirect: '/' }),
  (req, res) => {
    const token = jwt.sign({ id: req.user._id }, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRE,
    });
    
    // Redireciona para o frontend com o token
    res.redirect(`${process.env.FRONTEND_URL}/dashboard?token=${token}`);
  }
);

/**
 * @swagger
 * /api/auth/me:
 *   get:
 *     summary: Obter informações do usuário atual
 *     description: Retorna as informações do usuário autenticado com base no token JWT
 *     tags: [Authentication]
 *     security:
 *       - BearerAuth: []
 *     responses:
 *       200:
 *         description: Informações do usuário
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/User'
 *       401:
 *         description: Não autorizado
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       500:
 *         description: Erro no servidor
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.get('/me', async (req, res) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    
    if (!token) {
      return res.status(401).json({ message: 'Not authorized, no token' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id).select('-password');
    
    res.json(user);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
});

/**
 * @swagger
 * /api/auth/logout:
 *   get:
 *     summary: Logout do usuário
 *     description: Realiza o logout do usuário atual
 *     tags: [Authentication]
 *     responses:
 *       200:
 *         description: Logout realizado com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Logged out successfully
 */
router.get('/logout', (req, res) => {
  req.logout();
  res.json({ message: 'Logged out successfully' });
});

module.exports = router;