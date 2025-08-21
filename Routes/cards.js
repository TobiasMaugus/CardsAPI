const express = require('express');
const { protect } = require('../middleware/auth');
const Card = require('../models/Card');
const router = express.Router();

/**
 * @swagger
 * /api/cards:
 *   get:
 *     summary: Obter todos os cards do usuário
 *     description: Retorna todos os cards pertencentes ao usuário autenticado
 *     tags: [Cards]
 *     security:
 *       - BearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de cards do usuário
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Card'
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
router.get('/', protect, async (req, res) => {
  try {
    const cards = await Card.find({ userId: req.user._id });
    res.json(cards);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
});

/**
 * @swagger
 * /api/cards/{id}:
 *   get:
 *     summary: Obter um card específico
 *     description: Retorna um card específico pertencente ao usuário autenticado
 *     tags: [Cards]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID do card
 *     responses:
 *       200:
 *         description: Card encontrado
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Card'
 *       401:
 *         description: Não autorizado
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       404:
 *         description: Card não encontrado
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
router.get('/:id', protect, async (req, res) => {
  try {
    const card = await Card.findOne({ _id: req.params.id, userId: req.user._id });

    if (!card) {
      return res.status(404).json({ message: 'Card not found' });
    }

    res.json(card);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
});

/**
 * @swagger
 * /api/cards:
 *   post:
 *     summary: Criar um novo card
 *     description: Cria um novo card para o usuário autenticado
 *     tags: [Cards]
 *     security:
 *       - BearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *               - description
 *               - image
 *               - link
 *               - technologies
 *             properties:
 *               title:
 *                 type: string
 *                 example: Meu Projeto React
 *               description:
 *                 type: string
 *                 example: Um projeto incrível em React
 *               image:
 *                 type: string
 *                 example: https://exemplo.com/imagem.jpg
 *               link:
 *                 type: string
 *                 example: https://github.com/usuario/projeto
 *               technologies:
 *                 type: array
 *                 items:
 *                   type: string
 *                 example: ["React", "Node.js", "MongoDB"]
 *     responses:
 *       201:
 *         description: Card criado com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Card'
 *       400:
 *         description: Dados inválidos
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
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
router.post('/', protect, async (req, res) => {
  try {
    const { title, description, image, link, technologies } = req.body;

    const card = await Card.create({
      title,
      description,
      image,
      link,
      technologies,
      userId: req.user._id,
    });

    res.status(201).json(card);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
});

/**
 * @swagger
 * /api/cards/{id}:
 *   put:
 *     summary: Atualizar um card
 *     description: Atualiza um card existente do usuário autenticado
 *     tags: [Cards]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID do card
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *                 example: Meu Projeto React Atualizado
 *               description:
 *                 type: string
 *                 example: Descrição atualizada do projeto
 *               image:
 *                 type: string
 *                 example: https://exemplo.com/nova-imagem.jpg
 *               link:
 *                 type: string
 *                 example: https://github.com/usuario/projeto-atualizado
 *               technologies:
 *                 type: array
 *                 items:
 *                   type: string
 *                 example: ["React", "Node.js", "MongoDB", "Express"]
 *     responses:
 *       200:
 *         description: Card atualizado com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Card'
 *       400:
 *         description: Dados inválidos
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       401:
 *         description: Não autorizado
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       404:
 *         description: Card não encontrado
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
router.put('/:id', protect, async (req, res) => {
  try {
    const { title, description, image, link, technologies } = req.body;

    let card = await Card.findOne({ _id: req.params.id, userId: req.user._id });

    if (!card) {
      return res.status(404).json({ message: 'Card not found' });
    }

    card = await Card.findByIdAndUpdate(
      req.params.id,
      { title, description, image, link, technologies },
      { new: true, runValidators: true }
    );

    res.json(card);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
});

/**
 * @swagger
 * /api/cards/{id}:
 *   delete:
 *     summary: Excluir um card
 *     description: Exclui um card do usuário autenticado
 *     tags: [Cards]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID do card
 *     responses:
 *       200:
 *         description: Card excluído com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Card removed
 *       401:
 *         description: Não autorizado
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       404:
 *         description: Card não encontrado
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
router.delete('/:id', protect, async (req, res) => {
  try {
    const card = await Card.findOne({ _id: req.params.id, userId: req.user._id });

    if (!card) {
      return res.status(404).json({ message: 'Card not found' });
    }

    await Card.findByIdAndDelete(req.params.id);

    res.json({ message: 'Card removed' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
});

module.exports = router;