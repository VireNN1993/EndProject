const express = require('express');
const router = express.Router();
const {
  createReview,
  getProductReviews,
  updateReview,
  deleteReview
} = require('../controllers/reviewController');
const { isUser } = require('../middleware/auth');
const { validate, schemas } = require('../middleware/validate');

router.post('/', isUser, validate(schemas.review), createReview);
router.get('/product/:productId', getProductReviews);
router.put('/:id', isUser, updateReview);
router.delete('/:id', isUser, deleteReview);

module.exports = router;

