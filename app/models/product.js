// {
//   _id: ObjectId,
//   name: "iPhone 14",
//   category: "Electronics",
//   price: 80000,
//   stock: 50
// }

const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const productSchema = new Schema(
  {
      name: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      required: true,
    },
    price: {
      type: Number,
      required: true,
    },
    stock: {
      type: Number,
      required: true,
    }
  },
);

const Product = mongoose.model("Product", productSchema);

module.exports = Product;