import { Router } from 'express';
import cashController from './cash.controller.js';

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Cash
 *   description: Cash session management
 */

router.post('/open', cashController.open);
router.post('/:id/close', cashController.close);
router.get('/open', cashController.getOpen);

export default router;