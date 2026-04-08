const express=require('express');
const LookupController = require('../controllers/lookupController');

const router=express.Router();


//lookup

router.get('/user/with/order',LookupController.getUsersWithOrders) //Fetch all users with their orders
router.get('/order/with/user',LookupController.getOrdersWithUser) //Get all orders with user details (name, email)
router.get('/user/atleast/one/order',LookupController.getUsersWithAtleastOneOrder) //Find users who have placed at least one order.
router.get('/user/no/order',LookupController.getUsersWithNoOrders) // users who have never placed any order
router.get('/order/with/items',LookupController.getOrdersWithItems) //Fetch orders along with their order items.
router.get('/order/with/product',LookupController.getOrderWithProduct) //Get order details with product information.
router.get('/order/summary',LookupController.getOrderSummary) //Fetch full order summary: user info, products, total amount.
router.get('/order/with/payment',LookupController.getOrderWithPayment) //Join orders with payments and show payment status
router.get('/payment/not/complete',LookupController.getPaymentNotComplete)  //Find orders where payment is not completed.
router.get('/user/latest/order',LookupController.getUserWithLatestOrder) //Fetch users with their latest order only.

module.exports=router