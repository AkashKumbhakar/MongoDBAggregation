const User = require("../../models/user");

class UserController {
  async createUser(req, res) {
    try {
      const { name, email, city } = req.body;

      if (!name || !email || !city) {
        return res.status(400).json({
          success: false,
          message: "Please fill all required fields",
        });
      }
      const user = new User({ name, email, city });
      const savedUser = await user.save();

      return res.status(200).json({
        message: "User created successfully",
        data: savedUser,
      });
    } catch (err) {
      return res.status(500).json({
        message: "Error creating user",
        error: err.message,
      });
    }
  }

  async getUser(req, res) {
    try {
      const users = await User.find();
      return res.status(200).json({
        message: "Users fetched successfully",
        count: users.length,
        data: users,
      });
    } catch (err) {
      return res.status(500).json({
        message: "Error fetching users",
        error: err.message,
      });
    }
  }
}

module.exports = new UserController();
