// {
//   _id: ObjectId,
//   userId: ObjectId,
//   totalAmount: 90000,
//   status: "completed", // pending, completed, cancelled
//   createdAt: ISODate
// }

const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const orderSchema = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref:"User",
      required: true, 
    },
    totalAmount: {
      type: Number,
      required: true,
    },
    status: {
      type: String,
      required: true,
      enum: ["pending", "completed", "cancelled"],
    }
  },
  {
    timestamps: true,
  }
);

const Order = mongoose.model("Order", orderSchema);

module.exports = Order;