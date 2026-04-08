// {
//   _id: ObjectId,
//   name: "Raju",
//   email: "raju@test.com",
//   city: "Kolkata",
//   createdAt: ISODate
// }

const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
      name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
    },
    city: {
      type: String,
      required: true,
    }
  },
  {
    timestamps: true,
  }
);

const User = mongoose.model("User", userSchema);

module.exports = User;