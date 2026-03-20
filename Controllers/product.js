import { Product } from "../Models/Product.js";

// ✅ Add Product
export const addProduct = async (req, res) => {
  try {
    const product = await Product.create(req.body);
    res.json({
      message: "Product Added Successfully!",
      product,
      success: true,
    });
  } catch (error) {
    res.json({ message: error.message, success: false });
  }
};

// ✅ Get All Products
export const getAllProducts = async (req, res) => {
  try {
    const products = await Product.find();
    if (!products.length)
      return res.json({ message: "No Products Found", success: false });

    res.json({ message: "All Products Fetched!", products, success: true });
  } catch (error) {
    res.json({ message: error.message, success: false });
  }
};

// ✅ Get Product By ID
export const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product)
      return res.json({ message: "Invalid Product ID", success: false });

    res.json({ message: "Product Fetched!", product, success: true });
  } catch (error) {
    res.json({ message: error.message, success: false });
  }
};

// ✅ Update Product By ID
export const updateProductById = async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (!product)
      return res.json({ message: "Invalid Product ID", success: false });

    res.json({ message: "Product Updated!", product, success: true });
  } catch (error) {
    res.json({ message: error.message, success: false });
  }
};

// ✅ Delete Product By ID
export const deleteProductById = async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product)
      return res.json({ message: "Invalid Product ID", success: false });

    res.json({ message: "Product Deleted!", success: true });
  } catch (error) {
    res.json({ message: error.message, success: false });
  }
};
