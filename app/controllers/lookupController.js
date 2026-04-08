const User = require("../models/user");
const Order = require("../models/order");

class LookupController {
   //Fetch all users with their orders
  async getUsersWithOrders(req, res) {
    try {
      const users = await User.aggregate([
        { $lookup: {from: "orders", localField: "_id", foreignField: "userId", as: "orders", } },
      ]);
      return res.status(200).json({
        success: true,
        message: "Users with their orders",
        data: users,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }
   //Get all orders with user details (name, email)
  async getOrdersWithUser(req, res) {
    try {
      const orders = await Order.aggregate([
        { $lookup: { from: "users",  localField: "userId", foreignField: "_id",  as: "user",  }, },
        { $unwind: "$user", },
        { $project: {
            totalAmount: 1,
            status: 1,
            createdAt: 1,
            "user.name": 1,
            "user.email": 1,
          },
        },
      ]);

      return res.status(200).json({
        success:true,
        message: "Orders with user details",
        data: orders,
      });
    } catch (error) {
      return res.status(500).json({
        success:false,
        message: error.message,
      });
    }
  }
   //Find users who have placed at least one order.
  async getUsersWithAtleastOneOrder(req, res) {
    try {
      const users = await User.aggregate([
        { $lookup: {  from: "orders", localField: "_id", foreignField: "userId", as: "orders", }, },
        { $addFields: {
            orderCount: { $size: "$orders" },
          },
        },
        { $match: { orderCount: { $gt: 0 }  }}, 
      ]);

      res.status(200).json({ data: users });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
   //users who have never placed any order
  async getUsersWithNoOrders(req, res) {
    try {
      const users = await User.aggregate([
        { $lookup: { from: "orders", localField: "_id", foreignField: "userId", as: "orders", }, },
        { $match: { orders: { $size: 0 }, }, }, 
      ]);

      return res.status(200).json({
        message: "Users with no orders",
        data: users,
      });
    } catch (error) {
      return res.status(500).json({
        message: "Error fetching users",
        error: error.message,
      });
    }
  }
   //Fetch orders along with their order items.
   async getOrdersWithItems(req, res) {
  try {
    const orders = await Order.aggregate([
      {  $lookup: { from: "orderitems",  localField: "_id", foreignField: "orderId", as: "items", }, },
    ]);
    res.status(200).json({
      message: "Orders with items",
      data: orders,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error fetching orders",
      error: error.message,
    });
  }
}
   //Get order details with product information.
    async getOrderWithProduct(req, res){
        try {
            const data = await Order.aggregate([
                { $lookup: { from: "orderitems", localField: "_id", foreignField: "orderId", pipeline: [ { $lookup: { from: "products", localField: "productId", foreignField: "_id", as: "product" } }, { $unwind: "$product" } ], as: "items" } }
            ]);
            res.status(200).json({success: true, data});
        } catch (error) { res.status(500).json({success: false, message: error.message}); }
    }

    //Fetch full order summary: user info, products, total amount.
    async getOrderSummary(req, res){
        try {
            const data = await Order.aggregate([
                { $lookup: { from: "users", localField: "userId", foreignField: "_id", as: "user" } },
                { $unwind: "$user" },
                { $lookup: { from: "orderitems", localField: "_id", foreignField: "orderId", pipeline: [ { $lookup: { from: "products", localField: "productId", foreignField: "_id", as: "product" } }, { $unwind: "$product" } ], as: "products" } }
            ]);
            res.status(200).json({success: true, data});
        } catch (error) { res.status(500).json({success: false, message: error.message}); }
    }

    //Join orders with payments and show payment status.
    async getOrderWithPayment(req, res){
        try {
            const data = await Order.aggregate([
                { $lookup: { from: "payments", localField: "_id", foreignField: "orderId", as: "payment" } },
                { $unwind: { path: "$payment", preserveNullAndEmptyArrays: true } }
            ]);
            res.status(200).json({success: true, data});
        } catch (error) { res.status(500).json({success: false, message: error.message}); }
    }

    //Find orders where payment is not completed.
    async getPaymentNotComplete(req, res){
        try {
            const data = await Order.aggregate([
                { $lookup: { from: "payments", localField: "_id", foreignField: "orderId", as: "payment" } },
                { $unwind: "$payment" },
                { $match: { "payment.status": { $ne: "paid" } } }
            ]);
            res.status(200).json({success: true, data});
        } catch (error) { res.status(500).json({success: false, message: error.message}); }
    }

    //Fetch users with their latest order only.
    async getUserWithLatestOrder(req, res){
        try {
            const data = await User.aggregate([
                { $lookup: { from: "orders", localField: "_id", foreignField: "userId", pipeline: [ { $sort: { createdAt: -1 } }, { $limit: 1 } ], as: "latestOrder" } }
            ]);
            res.status(200).json({success: true, data});
        } catch (error) { res.status(500).json({success: false, message: error.message}); }
    }

}

module.exports = new LookupController();
