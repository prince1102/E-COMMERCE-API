import { Cart } from "../Models/Cart.js";

// ✅ Add Product To Cart
export const addToCart = async (req, res) => {
  const { productId, title, price, qty } = req.body;
  const userId = req.user._id; // Auth middleware se aata hai

  let cart = await Cart.findOne({ userId });

  if (!cart) cart = new Cart({ userId, items: [] });

  const itemIndex = cart.items.findIndex(
    (item) => item.productId.toString() === productId
  );

  if (itemIndex > -1) {
    cart.items[itemIndex].qty += qty;
    cart.items[itemIndex].price += price * qty;
  } else {
    cart.items.push({ productId, title, price, qty });
  }

  await cart.save();
  res.json({ message: "Item Added To Cart", cart, success: true });
};

// ✅ Get User Cart
export const userCart = async (req, res) => {
  const userId = req.user._id;

  const cart = await Cart.findOne({ userId });
  if (!cart) return res.json({ message: "Cart Not Found", success: false });

  res.json({ message: "User Cart Fetched!", cart, success: true });
};

// ✅ Remove Product From Cart
export const removeProductFromCart = async (req, res) => {
  const { productId } = req.params;
  const userId = req.user._id;

  let cart = await Cart.findOne({ userId });
  if (!cart) return res.json({ message: "Cart Not Found", success: false });

  cart.items = cart.items.filter(
    (item) => item.productId.toString() !== productId
  );

  await cart.save();
  res.json({ message: "Product Removed From Cart", cart, success: true });
};

// ✅ Clear Entire Cart
export const clearCart = async (req, res) => {
  const userId = req.user._id;

  let cart = await Cart.findOne({ userId });
  if (!cart) cart = new Cart({ userId, items: [] });
  else cart.items = [];

  await cart.save();
  res.json({ message: "Cart Cleared!", cart, success: true });
};

// ✅ Decrease Quantity Of Product
export const decreaseProductQty = async (req, res) => {
  const { productId, qty } = req.body;
  const userId = req.user._id;

  let cart = await Cart.findOne({ userId });
  if (!cart) return res.json({ message: "Cart Not Found", success: false });

  const itemIndex = cart.items.findIndex(
    (item) => item.productId.toString() === productId
  );

  if (itemIndex > -1) {
    const item = cart.items[itemIndex];
    const pricePerUnit = item.price / item.qty;

    if (item.qty > qty) {
      item.qty -= qty;
      item.price -= pricePerUnit * qty;
    } else {
      cart.items.splice(itemIndex, 1); // remove item
    }

    await cart.save();
    res.json({ message: "Quantity Updated", cart, success: true });
  } else {
    res.json({ message: "Invalid Product ID", success: false });
  }
};
