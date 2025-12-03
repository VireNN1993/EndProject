const Product = require('../models/Product');

const getAllProducts = async (req, res, next) => {
  try {
    const { search, category, sort, page = 1, limit = 12, minPrice, maxPrice, minRating } = req.query;
    let query = {};

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    if (category && category !== 'all') {
      query.category = category;
    }

    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = parseFloat(minPrice);
      if (maxPrice) query.price.$lte = parseFloat(maxPrice);
    }

    if (minRating) {
      query.averageRating = { $gte: parseFloat(minRating) };
    }

    let sortOption = { createdAt: -1 };
    if (sort === 'price-asc') sortOption = { price: 1 };
    if (sort === 'price-desc') sortOption = { price: -1 };
    if (sort === 'name-asc') sortOption = { title: 1 };
    if (sort === 'name-desc') sortOption = { title: -1 };
    if (sort === 'rating-desc') sortOption = { averageRating: -1 };
    if (sort === 'rating-asc') sortOption = { averageRating: 1 };

    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);
    const skip = (pageNum - 1) * limitNum;

    const products = await Product.find(query)
      .sort(sortOption)
      .populate('createdBy', 'firstname lastname email')
      .limit(limitNum)
      .skip(skip);

    const total = await Product.countDocuments(query);

    res.json({
      success: true,
      count: products.length,
      total,
      page: pageNum,
      pages: Math.ceil(total / limitNum),
      data: products
    });
  } catch (error) {
    next(error);
  }
};

const getProductById = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id)
      .populate('createdBy', 'firstname lastname email');

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    res.json({
      success: true,
      data: product
    });
  } catch (error) {
    next(error);
  }
};

const createProduct = async (req, res, next) => {
  try {
    const { title, description, price, category, stock } = req.body;
    const image = req.file ? `/uploads/${req.file.filename}` : '/uploads/default-product.png';

    const product = await Product.create({
      title,
      description,
      price: parseFloat(price),
      category: category || 'General',
      stock: stock ? parseInt(stock) : 0,
      image,
      createdBy: req.user._id
    });

    const populatedProduct = await Product.findById(product._id)
      .populate('createdBy', 'firstname lastname email');

    res.status(201).json({
      success: true,
      message: 'Product created successfully',
      data: populatedProduct
    });
  } catch (error) {
    next(error);
  }
};

const updateProduct = async (req, res, next) => {
  try {
    let product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    const { title, description, price, category, stock } = req.body;
    const updateData = { title, description, price: parseFloat(price), category };
    
    if (stock !== undefined) {
      updateData.stock = parseInt(stock);
    }

    if (req.file) {
      updateData.image = `/uploads/${req.file.filename}`;
    }

    product = await Product.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    ).populate('createdBy', 'firstname lastname email');

    res.json({
      success: true,
      message: 'Product updated successfully',
      data: product
    });
  } catch (error) {
    next(error);
  }
};

const deleteProduct = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    await Product.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: 'Product deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

const getRecommendedProducts = async (req, res, next) => {
  try {
    const { productId } = req.params;
    const product = await Product.findById(productId);

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    const recommended = await Product.find({
      $or: [
        { category: product.category },
        { averageRating: { $gte: 4 } }
      ],
      _id: { $ne: productId }
    })
      .sort({ averageRating: -1, numReviews: -1 })
      .limit(4)
      .populate('createdBy', 'firstname lastname email');

    res.json({
      success: true,
      count: recommended.length,
      data: recommended
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  getRecommendedProducts
};

