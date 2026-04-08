const User = require("../models/user");
const Order = require("../models/order");
const OrderItem = require("../models/orderItem");

class GroupController{
        // Calculate total revenue from all orders.
        async getRevenue(req, res){
            try {
                const data = await Order.aggregate([
                    { $group: { _id: null, totalRevenue: { $sum: "$totalAmount" } } }
                ]);
                res.status(200).json({success: true, data});
            } catch (error) { res.status(500).json({success: false, message: error.message}); }
        }
    
        // Count total number of orders per user.
        async getTotalOrder(req, res){
            try {
                const data = await Order.aggregate([
                    { $group: { _id: "$userId", totalOrders: { $sum: 1 } } }
                ]);
                res.status(200).json({success: true, data});
            } catch (error) { res.status(500).json({success: false, message: error.message}); }
        }
    
        //  Find average order value per user.
        async getAvgNumOrder(req, res){
            try {
                const data = await Order.aggregate([
                    { $group: { _id: "$userId", avgOrderValue: { $avg: "$totalAmount" } } }
                ]);
                res.status(200).json({success: true, data});
            } catch (error) { res.status(500).json({success: false, message: error.message}); }
        }
    
        // Get maximum order amount.
        async getMaxOrderAmount(req, res){
            try {
                const data = await Order.aggregate([
                    { $group: { _id: null, maxAmount: { $max: "$totalAmount" } } }
                ]);
                res.status(200).json({success: true, data});
            } catch (error) { res.status(500).json({success: false, message: error.message}); }
        }
    
        // Group orders by status and count them.
        async getGroupOrder(req, res){
            try {
                const data = await Order.aggregate([
                    { $group: { _id: "$status", count: { $sum: 1 } } }
                ]);
                res.status(200).json({success: true, data});
            } catch (error) { res.status(500).json({success: false, message: error.message}); }
        }
    
        // Calculate monthly revenue.
        async getMonthlyRevenue(req, res){
            try {
                const data = await Order.aggregate([
                    { $group: { _id: { year: { $year: "$createdAt" }, month: { $month: "$createdAt" } }, totalRevenue: { $sum: "$totalAmount" } } },
                    { $sort: { "_id.year": 1, "_id.month": 1 } }
                ]);
                res.status(200).json({success: true, data});
            } catch (error) { res.status(500).json({success: false, message: error.message}); }
        }
    
        // Find top 5 users based on total spending.
        async getTop5user(req, res){
            try {
                const data = await Order.aggregate([
                    { $group: { _id: "$userId", totalSpent: { $sum: "$totalAmount" } } },
                    { $sort: { totalSpent: -1 } },
                    { $limit: 5 },
                    { $lookup: { from: "users", localField: "_id", foreignField: "_id", as: "user" } },
                    { $unwind: "$user" }
                ]);
                res.status(200).json({success: true, data});
            } catch (error) { res.status(500).json({success: false, message: error.message}); }
        }
    
        // Count products sold per category.
        async getProducyByCategory(req, res){
            try {
                const data = await OrderItem.aggregate([
                    { $lookup: { from: "products", localField: "productId", foreignField: "_id", as: "product" } },
                    { $unwind: "$product" },
                    { $group: { _id: "$product.category", count: { $sum: "$quantity" } } }
                ]);
                res.status(200).json({success: true, data});
            } catch (error) { res.status(500).json({success: false, message: error.message}); }
        }
    
        // Find duplicate users based on email.
        async getDuplicateUser(req, res){
            try {
                const data = await User.aggregate([
                    { $group: { _id: "$email", count: { $sum: 1 }, users: { $push: "$_id" } } },
                    { $match: { count: { $gt: 1 } } }
                ]);
                res.status(200).json({success: true, data});
            } catch (error) { res.status(500).json({success: false, message: error.message}); }
        }
    
        // Get total quantity sold per product.
        async getSoldQuantityProduct(req, res){
            try {
                const data = await OrderItem.aggregate([
                    { $group: { _id: "$productId", totalQuantity: { $sum: "$quantity" } } },
                    { $lookup: { from: "products", localField: "_id", foreignField: "_id", as: "product" } },
                    { $unwind: "$product" }
                ]);
                res.status(200).json({success: true, data});
            } catch (error) { res.status(500).json({success: false, message: error.message}); }
        }
}

module.exports = new GroupController();