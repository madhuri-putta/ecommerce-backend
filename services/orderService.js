const Order = require("../models/ordermodel");

const createOrder = async (orderData) => {
  return await Order.create(orderData);
};

const getAllOrders = async () => {
  return await Order.find().populate("userId").populate("productId");
};

module.exports = {
  createOrder,
  getAllOrders,
};
