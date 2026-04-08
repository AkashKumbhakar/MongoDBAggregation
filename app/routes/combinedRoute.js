const express=require('express');
const CombinedController = require('../controllers/combinedController');

const router=express.Router();


//combined

router.get('/total/spending',CombinedController.getTotalSpending)  // Join users and orders → calculate total spending per user.
router.get('/user/spend/50',CombinedController.getUser50Spend) // Find users who spent more than ₹50,000.
router.get('/product/sold/top',CombinedController.getTopSellProd) // Get top-selling products.
router.get('/avg/order/category',CombinedController.getAvgOrderPerCategory) // Find average order value per category.
router.get('/revenue/with/user',CombinedController.getRevenueWithUser) //  Get total revenue per user with user details.
router.get('/user/more/order/3',CombinedController.getUser3order) // Find users who placed more than 3 orders.
router.get('/revenue/daily',CombinedController.getDailyRevenue) //  Get daily revenue report.
router.get('/amount/paid',CombinedController.getToalPaidAmount)   //  Join orders + payments → calculate total paid amount.
router.get('/product/not/order',CombinedController.getProductNotOrdered) // Find products that were never ordered.
router.get('/facet/dashboard',CombinedController.getFacetDashboard) // Build a dashboard using $facet

module.exports=router;

