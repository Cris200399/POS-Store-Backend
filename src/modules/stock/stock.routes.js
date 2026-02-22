import { Router } from 'express';
import stockController from './stock.controller.js';

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Stock
 *   description: Stock management
 */

/**
 * @swagger
 * /stock:
 *   post:
 *     summary: Create stock entry (purchase)
 *     tags: [Stock]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               items:
 *                 type: array
 *                 items:
 *                   type: object
 *                   properties:
 *                     productId:
 *                       type: string
 *                     quantity:
 *                       type: number
 *                     costPerUnit:
 *                       type: number
 *     responses:
 *       201:
 *         description: Stock entry created
 */
router.post('/', stockController.create);

export default router;