const express = require("express");

const router = express.Router();

const orderHandler = require("../handlers/orderhandler");

router.post("/", orderHandler.createOrder);

router.get("/", orderHandler.getOrders);

module.exports = router;
