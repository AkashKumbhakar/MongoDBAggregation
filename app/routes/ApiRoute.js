const express = require("express");
const UserController = require("../controllers/ModelDataAdd/userController");
const ProductController = require("../controllers/ModelDataAdd/productController");
const OrderController = require("../controllers/ModelDataAdd/orderController");
const OrderItemController = require("../controllers/ModelDataAdd/orderItemController");
const PaymentConytroller = require("../controllers/ModelDataAdd/paymentConytroller");

const router = express.Router();

//post data
router.post("/create/user", UserController.createUser);
router.post("/create/product", ProductController.createProduct);
router.post("/create/order", OrderController.createOrder);
router.post("/create/orderItem", OrderItemController.createOrderItem);
router.post("/create/payment", PaymentConytroller.createPayment);

//get data
router.get("/user", UserController.getUser);
router.get("/product", ProductController.getProduct);
router.get("/order", OrderController.getOrder);
router.get("/orderItem", OrderItemController.getOrderItem);
router.get("/payment", PaymentConytroller.getPayment);

module.exports = router;
