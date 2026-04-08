const Order = require("../../models/order");

class OrderController {
  async createOrder(req, res) {
    try {
      const data = new Order(req.body);
      await data.save();
      return res.status(200).json({
        success: true,
        message: "Order Created Successfully",
        data: data,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  async getOrder(req, res) {
    try {
      const orders = await Order.find();
      return res.status(200).json({
        message: "orders fetched successfully",
        count: orders.length,
        data: orders,
      });
    } catch (err) {
      return res.status(500).json({
        message: "Error fetching orders",
        error: err.message,
      });
    }
  }
}

module.exports = new OrderController();
