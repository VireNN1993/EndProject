const express = require('express');
const router = express.Router();
const {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  getRecommendedProducts
} = require('../controllers/productController');
const { isUser, isAdmin } = require('../middleware/auth');
const { validate, schemas } = require('../middleware/validate');
const upload = require('../middleware/upload');

router.get('/', getAllProducts);
router.get('/:id/recommended', getRecommendedProducts);
router.get('/:id', getProductById);
router.post('/', isUser, isAdmin, upload.single('image'), validate(schemas.product), createProduct);
router.put('/:id', isUser, isAdmin, upload.single('image'), validate(schemas.product), updateProduct);
router.delete('/:id', isUser, isAdmin, deleteProduct);

module.exports = router;

