const OrderItem = require("../../models/orderItem");

class OrderItemController {
  async createOrderItem(req, res) {
    try {
      const data = new OrderItem(req.body);
      await data.save();
      return res.status(200).json({
        success: true,
        message: "Order Item Created Successfully",
        data: data,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  async getOrderItem(req, res) {
    try {
      const orderItems = await OrderItem.find();
      return res.status(200).json({
        message: "orderItems fetched successfully",
        count: orderItems.length,
        data: orderItems,
      });
    } catch (err) {
      return res.status(500).json({
        message: "Error fetching orderItems",
        error: err.message,
      });
    }
  }
}

module.exports = new OrderItemController();
