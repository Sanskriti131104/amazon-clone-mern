import mongoose from 'mongoose';
import Order from '../Models/Order.js';
import Cart from '../Models/Cart.js';

// Helper to validate ObjectId format
const isValidId = (id) => mongoose.Types.ObjectId.isValid(id);

// @desc    Create new order from cart items and clear cart
// @route   POST /api/orders
export const createOrder = async (req, res) => {
  try {
    const {
      userId,
      shippingAddress,
      paymentMethod,
      shippingPrice,
      taxPrice,
    } = req.body;

    // ✅ Validate required fields
    if (!userId || !shippingAddress) {
      return res.status(400).json({
        success: false,
        message: 'User ID and Shipping Address are required',
      });
    }

    if (!isValidId(userId)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid User ID format',
      });
    }

    // ✅ Validate shipping address structure
    const { address, city, postalCode, country } = shippingAddress;

    if (!address || !city || !postalCode || !country) {
      return res.status(400).json({
        success: false,
        message: 'Incomplete shipping address',
      });
    }

    // 1. Fetch cart safely
    const cart = await Cart.findOne({ user: userId }).populate(
      'items.product'
    );

    if (!cart || !Array.isArray(cart.items) || cart.items.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Your cart is empty',
      });
    }

    // 2. Build order items safely
    const orderItems = cart.items
      .filter((item) => item.product) // prevent null product crash
      .map((item) => ({
        product: item.product._id,
        title: item.product.title,
        quantity: item.quantity,
        image: item.product.image,
        price: item.product.price,
      }));

    if (orderItems.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'No valid products in cart',
      });
    }

    // 3. Calculate prices
    const itemsPrice = orderItems.reduce(
      (acc, item) => acc + item.price * item.quantity,
      0
    );

    const calculatedShippingPrice =
      shippingPrice ?? (itemsPrice > 100 ? 0 : 10);

    const calculatedTaxPrice =
      taxPrice ?? Number((0.15 * itemsPrice).toFixed(2));

    const totalPrice =
      itemsPrice + calculatedShippingPrice + calculatedTaxPrice;

    // 4. Create order
    const order = new Order({
      user: userId,
      orderItems,
      shippingAddress,
      paymentMethod: paymentMethod || 'PayPal',
      itemsPrice,
      shippingPrice: calculatedShippingPrice,
      taxPrice: calculatedTaxPrice,
      totalPrice,
      isPaid: false,
      isDelivered: false,
    });

    const createdOrder = await order.save();

    // 5. Clear cart safely
    cart.items = [];
    await cart.save();

    return res.status(201).json({
      success: true,
      data: createdOrder,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message,
    });
  }
};

// @desc    Get order by ID
// @route   GET /api/orders/:id
export const getOrderById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!isValidId(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid Order ID format',
      });
    }

    const order = await Order.findById(id).populate('user', 'name email');

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found',
      });
    }

    return res.status(200).json({
      success: true,
      data: order,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message,
    });
  }
};

// @desc    Get logged in user orders
// @route   GET /api/orders/user/:userId
export const getMyOrders = async (req, res) => {
  try {
    const { userId } = req.params;

    if (!isValidId(userId)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid User ID format',
      });
    }

    const orders = await Order.find({ user: userId }).sort({
      createdAt: -1,
    });

    return res.status(200).json({
      success: true,
      data: orders,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message,
    });
  }
};