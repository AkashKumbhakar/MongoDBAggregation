const Payment = require("../../models/payment");

class paymentController {
  async createPayment(req, res) {
    try {
      const data = new Payment(req.body);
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

  async getPayment(req, res) {
    try {
      const paymnets = await Payment.find();
      return res.status(200).json({
        message: "paymnets fetched successfully",
        count: paymnets.length,
        data: paymnets,
      });
    } catch (err) {
      return res.status(500).json({
        message: "Error fetching paymnets",
        error: err.message,
      });
    }
  }
}

module.exports = new paymentController();
