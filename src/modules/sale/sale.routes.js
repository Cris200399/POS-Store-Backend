import { Router } from 'express';
import saleController from './sale.controller.js';

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Sales
 *   description: POS management
 */

router.post('/', saleController.create);

/**
 * @swagger
 * /sales/{id}/void:
 *   post:
 *     summary: Void a sale
 *     tags: [Sales]
 */
router.post('/:id/void', saleController.void);

/**
 * @swagger
 * /sales/{id}/void-clone:
 *   post:
 *     summary: Void and clone a sale
 *     tags: [Sales]
 */
router.post('/:id/void-clone', saleController.voidAndClone);

export default router;