import mongoose from 'mongoose';
import Cart from '../Models/Cart.js';
import Product from '../Models/Product.js';
import User from '../Models/User.js';

// Helper for structural ObjectId validation
const isValidId = (id) => mongoose.Types.ObjectId.isValid(id);

// Product fields to populate
const POPULATE_FIELDS = 'title price image countInStock';

// @desc    Get user's cart
// @route   GET /api/cart/:userId
export const getCart = async (req, res) => {
  try {
    const { userId } = req.params;

    if (!isValidId(userId)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid User ID format',
      });
    }

    const cart = await Cart.findOne({ user: userId }).populate(
      'items.product',
      POPULATE_FIELDS
    );

    if (!cart) {
      return res.status(200).json({
        success: true,
        data: {
          user: userId,
          items: [],
        },
      });
    }

    res.status(200).json({
      success: true,
      data: cart,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message,
    });
  }
};

// @desc    Add item to cart
// @route   POST /api/cart/add
export const addToCart = async (req, res) => {
  try {
    const { userId, productId, quantity } = req.body;

    const targetQty = quantity ?? 1;

    if (!userId || !productId) {
      return res.status(400).json({
        success: false,
        message: 'User ID and Product ID are required',
      });
    }

    if (!isValidId(userId) || !isValidId(productId)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid User ID or Product ID format',
      });
    }

    if (targetQty < 1) {
      return res.status(400).json({
        success: false,
        message: 'Quantity must be at least 1',
      });
    }

    // Check User
    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    // Check Product
    const product = await Product.findById(productId);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found',
      });
    }

    let cart = await Cart.findOne({ user: userId });

    let itemIndex = -1;

    if (cart) {
      itemIndex = cart.items.findIndex(
        (item) => item.product.toString() === productId
      );
    }

    const currentQty =
      itemIndex >= 0 ? cart.items[itemIndex].quantity : 0;

    if (currentQty + targetQty > product.countInStock) {
      return res.status(400).json({
        success: false,
        message: `Only ${product.countInStock} items available in stock`,
      });
    }

    if (!cart) {
      cart = new Cart({
        user: userId,
        items: [
          {
            product: productId,
            quantity: targetQty,
          },
        ],
      });
    } else {
      if (itemIndex >= 0) {
        cart.items[itemIndex].quantity += targetQty;
      } else {
        cart.items.push({
          product: productId,
          quantity: targetQty,
        });
      }
    }

    await cart.save();

    const updatedCart = await Cart.findById(cart._id).populate(
      'items.product',
      POPULATE_FIELDS
    );

    res.status(200).json({
      success: true,
      data: updatedCart,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message,
    });
  }
};

// @desc    Update cart item quantity
// @route   PUT /api/cart/update
export const updateCartItem = async (req, res) => {
  try {
    const { userId, productId, quantity } = req.body;

    const targetQty = quantity ?? 1;

    if (!userId || !productId) {
      return res.status(400).json({
        success: false,
        message: 'User ID and Product ID are required',
      });
    }

    if (!isValidId(userId) || !isValidId(productId)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid User ID or Product ID format',
      });
    }

    if (targetQty < 1) {
      return res.status(400).json({
        success: false,
        message: 'Quantity must be at least 1',
      });
    }

    // Check User
    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    // Check Product
    const product = await Product.findById(productId);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found',
      });
    }

    if (targetQty > product.countInStock) {
      return res.status(400).json({
        success: false,
        message: `Only ${product.countInStock} items available in stock`,
      });
    }

    const cart = await Cart.findOne({ user: userId });

    if (!cart) {
      return res.status(404).json({
        success: false,
        message: 'Cart not found',
      });
    }

    const itemIndex = cart.items.findIndex(
      (item) => item.product.toString() === productId
    );

    if (itemIndex === -1) {
      return res.status(404).json({
        success: false,
        message: 'Item not found in cart',
      });
    }

    cart.items[itemIndex].quantity = targetQty;

    await cart.save();

    const updatedCart = await Cart.findById(cart._id).populate(
      'items.product',
      POPULATE_FIELDS
    );

    res.status(200).json({
      success: true,
      data: updatedCart,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message,
    });
  }
};

// @desc    Remove cart item
// @route   DELETE /api/cart/remove
export const removeCartItem = async (req, res) => {
  try {
    const { userId, productId } = req.body;

    if (!userId || !productId) {
      return res.status(400).json({
        success: false,
        message: 'User ID and Product ID are required',
      });
    }

    if (!isValidId(userId) || !isValidId(productId)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid User ID or Product ID format',
      });
    }

    const cart = await Cart.findOne({ user: userId });

    if (!cart) {
      return res.status(404).json({
        success: false,
        message: 'Cart not found',
      });
    }

    const itemExists = cart.items.some(
      (item) => item.product.toString() === productId
    );

    if (!itemExists) {
      return res.status(404).json({
        success: false,
        message: 'Item not found in cart',
      });
    }

    cart.items = cart.items.filter(
      (item) => item.product.toString() !== productId
    );

    await cart.save();

    const updatedCart = await Cart.findById(cart._id).populate(
      'items.product',
      POPULATE_FIELDS
    );

    res.status(200).json({
      success: true,
      data: updatedCart,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message,
    });
  }
};

// @desc    Clear cart
// @route   DELETE /api/cart/clear/:userId
export const clearCart = async (req, res) => {
  try {
    const { userId } = req.params;

    if (!isValidId(userId)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid User ID format',
      });
    }

    const cart = await Cart.findOne({ user: userId });

    if (!cart) {
      return res.status(404).json({
        success: false,
        message: 'Cart not found',
      });
    }

    cart.items = [];

    await cart.save();

    res.status(200).json({
      success: true,
      message: 'Cart cleared successfully',
      data: cart,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message,
    });
  }
};