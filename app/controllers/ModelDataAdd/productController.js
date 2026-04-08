const Product = require("../../models/product");

class ProductController {
  async createProduct(req, res) {
    try {
      const { name, category, price, stock } = req.body;

      if (!name || !category || !price || !stock) {
        return res.status(400).json({
          success: false,
          message: "Please fill all required fields",
        });
      }
      const product = new Product({ name, category, price, stock });
      const savedProduct = await product.save();

      return res.status(200).json({
        message: "Product created successfully",
        data: savedProduct,
      });
    } catch (err) {
      return res.status(500).json({
        message: "Error creating product",
        error: err.message,
      });
    }
  }

  async getProduct(req, res) {
    try {
      const products = await Product.find();
      return res.status(200).json({
        message: "products fetched successfully",
        count: products.length,
        data: products,
      });
    } catch (err) {
      return res.status(500).json({
        message: "Error fetching products",
        error: err.message,
      });
    }
  }
}

module.exports = new ProductController();
