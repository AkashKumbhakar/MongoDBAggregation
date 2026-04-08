const User = require("../models/user");
const Order = require("../models/order");
const OrderItem = require("../models/orderItem");
const Payment = require("../models/payment");
const Product = require("../models/product");

class CombinedController{
     // Join users and orders → calculate total spending per user.
     async getTotalSpending(req, res){
        try {
            const data = await Order.aggregate([
                { $group: { _id: "$userId", totalSpent: { $sum: "$totalAmount" } } },
                { $lookup: { from: "users", localField: "_id", foreignField: "_id", as: "user" } },
                { $unwind: "$user" }
            ]);
            res.status(200).json({success: true, data});
        } catch (error) { res.status(500).json({success: false, message: error.message}); }
    }

    // Find users who spent more than ₹50,000.
    async getUser50Spend(req, res){
        try {
            const data = await Order.aggregate([
                { $group: { _id: "$userId", totalSpent: { $sum: "$totalAmount" } } },
                { $match: { totalSpent: { $gt: 50000 } } },
                { $lookup: { from: "users", localField: "_id", foreignField: "_id", as: "user" } },
                { $unwind: "$user" }
            ]);
            res.status(200).json({success: true, data});
        } catch (error) { res.status(500).json({success: false, message: error.message}); }
    }

    // Get top-selling products.
    async getTopSellProd(req, res){
        try {
            const data = await OrderItem.aggregate([
                { $group: { _id: "$productId", totalSold: { $sum: "$quantity" } } },
                { $sort: { totalSold: -1 } },
                { $limit: 10 },
                { $lookup: { from: "products", localField: "_id", foreignField: "_id", as: "product" } },
                { $unwind: "$product" }
            ]);
            res.status(200).json({success: true, data});
        } catch (error) { res.status(500).json({success: false, message: error.message}); }
    }

    // Find average order value per category.
    async getAvgOrderPerCategory(req, res){
        try {
            const data = await OrderItem.aggregate([
                { $lookup: { from: "products", localField: "productId", foreignField: "_id", as: "product" } },
                { $unwind: "$product" },
                { $lookup: { from: "orders", localField: "orderId", foreignField: "_id", as: "order" } },
                { $unwind: "$order" },
                { $group: { _id: "$product.category", avgValue: { $avg: "$order.totalAmount" } } }
            ]);
            res.status(200).json({success: true, data});
        } catch (error) { res.status(500).json({success: false, message: error.message}); }
    }

    //  Get total revenue per user with user details.
    async getRevenueWithUser(req, res){
        try {
            const data = await Order.aggregate([
                { $group: { _id: "$userId", totalRevenue: { $sum: "$totalAmount" } } },
                { $lookup: { from: "users", localField: "_id", foreignField: "_id", as: "user" } },
                { $unwind: "$user" }
            ]);
            res.status(200).json({success: true, data});
        } catch (error) { res.status(500).json({success: false, message: error.message}); }
    }

    // Find users who placed more than 3 orders.
    async getUser3order(req, res){
        try {
            const data = await Order.aggregate([
                { $group: { _id: "$userId", orderCount: { $sum: 1 } } },
                { $match: { orderCount: { $gt: 3 } } },
                { $lookup: { from: "users", localField: "_id", foreignField: "_id", as: "user" } },
                { $unwind: "$user" }
            ]);
            res.status(200).json({success: true, data});
        } catch (error) { res.status(500).json({success: false, message: error.message}); }
    }

    //  Get daily revenue report.
    async getDailyRevenue(req, res){
        try {
            const data = await Order.aggregate([
                { $group: { _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } }, totalRevenue: { $sum: "$totalAmount" } } },
                { $sort: { _id: 1 } }
            ]);
            res.status(200).json({success: true, data});
        } catch (error) { res.status(500).json({success: false, message: error.message}); }
    }

    //  Join orders + payments → calculate total paid amount.
    async getToalPaidAmount(req, res){
        try {
            const data = await Payment.aggregate([
                { $match: { status: "paid" } },
                { $group: { _id: "$orderId", totalPaid: { $sum: "$amount" } } },
                { $lookup: { from: "orders", localField: "_id", foreignField: "_id", as: "order" } },
                { $unwind: "$order" }
            ]);
            res.status(200).json({success: true, data});
        } catch (error) { res.status(500).json({success: false, message: error.message}); }
    }

    // Find products that were never ordered.
    async getProductNotOrdered(req, res){
        try {
            const data = await Product.aggregate([
                { $lookup: { from: "orderitems", localField: "_id", foreignField: "productId", as: "orderItems" } },
                { $match: { orderItems: { $size: 0 } } }
            ]);
            res.status(200).json({success: true, data});
        } catch (error) { res.status(500).json({success: false, message: error.message}); }
    }

    // Build a dashboard using $facet
    async getFacetDashboard(req, res){
        try {
            const data = await User.aggregate([
                {
                    $facet: {
                        totalUsers: [ { $count: "count" } ],
                        orderStats: [
                            { $lookup: { from: "orders", localField: "_id", foreignField: "userId", as: "orders" } },
                            { $unwind: "$orders" },
                            { $group: { _id: null, totalOrders: { $sum: 1 }, totalRevenue: { $sum: "$orders.totalAmount" } } }
                        ],
                        topUser: [
                            { $lookup: { from: "orders", localField: "_id", foreignField: "userId", as: "orders" } },
                            { $unwind: "$orders" },
                            { $group: { _id: "$_id", name: { $first: "$name" }, email: { $first: "$email" }, totalSpent: { $sum: "$orders.totalAmount" } } },
                            { $sort: { totalSpent: -1 } },
                            { $limit: 1 }
                        ]
                    }
                }
            ]);
            res.status(200).json({success: true, data});
        } catch (error) { res.status(500).json({success: false, message: error.message}); }
    }
}

module.exports = new CombinedController();