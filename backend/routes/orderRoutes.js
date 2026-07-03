import express from 'express';
import {
  createOrder,
  getOrderById,
  getMyOrders,
} from '../controllers/orderController.js';

const router = express.Router();

// ✅ Create order
router.post('/', createOrder);

// ✅ Get user orders (PUT THIS BEFORE /:id FOR SAFETY)
router.get('/user/:userId', getMyOrders);

// ✅ Get single order by ID
router.get('/:id', getOrderById);

export default router;