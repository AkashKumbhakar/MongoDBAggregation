const express=require('express');
const GroupController = require('../controllers/groupController');

const router=express.Router();


//group

router.get('/revenue',GroupController.getRevenue) // Calculate total revenue from all orders.
router.get('/total/order',GroupController.getTotalOrder) // Count total number of orders per user.
router.get('/avg/order',GroupController.getAvgNumOrder) //  Find average order value per user.
router.get('/max/order',GroupController.getMaxOrderAmount) // Get maximum order amount.
router.get('/order/group',GroupController.getGroupOrder) // Group orders by status and count them.
router.get('/revenue/monthly',GroupController.getMonthlyRevenue) // Calculate monthly revenue.
router.get('/user/top5',GroupController.getTop5user) // Find top 5 users based on total spending.
router.get('/product/by/category',GroupController.getProducyByCategory) // Count products sold per category.
router.get('/user/duplicate',GroupController.getDuplicateUser)   // Find duplicate users based on email.
router.get('/product/sold',GroupController.getSoldQuantityProduct) // Get total quantity sold per product.

module.exports=router;