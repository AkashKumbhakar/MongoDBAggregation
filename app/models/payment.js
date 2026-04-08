// {
//   _id: ObjectId,
//   orderId: ObjectId,
//   paymentMethod: "UPI",
//   amount: 90000,
//   status: "paid",
//   paidAt: ISODate
// }

const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const paymentSchema = new Schema(
  {
    orderId: {
      type: Schema.Types.ObjectId,
      ref:"Order",
      required: true, 
    },
    paymentMethod: {
      type: String,
      enum: ["UPI", "CARD", "NETBANKING", "COD"],
      required: true,
    },
    amount: {
      type: Number,
      required: true,
    },
    status: {
      type: String,
      enum: ["pending", "paid", "failed"],
      default: "pending",
    },
    paidAt: {
      type: Date,
    },
  },
  {
    timestamps: true,
  }
);

const Payment = mongoose.model("Payment", paymentSchema);

module.exports = Payment;