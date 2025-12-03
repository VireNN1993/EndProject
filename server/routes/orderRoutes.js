const express = require('express');
const router = express.Router();
const {
  createOrder,
  getMyOrders,
  getOrderById,
  getAllOrders,
  updateOrderStatus
} = require('../controllers/orderController');
const { isUser, isAdmin } = require('../middleware/auth');
const { validate, schemas } = require('../middleware/validate');

router.post('/', isUser, validate(schemas.order), createOrder);
router.get('/my-orders', isUser, getMyOrders);
router.get('/:id', isUser, getOrderById);
router.get('/', isUser, isAdmin, getAllOrders);
router.put('/:id/status', isUser, isAdmin, updateOrderStatus);

module.exports = router;

