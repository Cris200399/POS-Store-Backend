import { Router } from 'express';
import productRoutes from './modules/product/product.routes.js';
import stockRoutes from './modules/stock/stock.routes.js';
import saleRoutes from './modules/sale/sale.routes.js';
import cashRoutes from './modules/cash/cash.routes.js';

const router = Router();

router.use('/products', productRoutes);
router.use('/stock', stockRoutes);
router.use('/sales', saleRoutes);

router.use('/cash', cashRoutes);

export default router;