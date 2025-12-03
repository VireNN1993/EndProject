const express = require('express');
const router = express.Router();
const {
  getWishlist,
  addToWishlist,
  removeFromWishlist
} = require('../controllers/wishlistController');
const { isUser } = require('../middleware/auth');

router.get('/', isUser, getWishlist);
router.post('/', isUser, addToWishlist);
router.delete('/:productId', isUser, removeFromWishlist);

module.exports = router;

