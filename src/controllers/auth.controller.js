const users = require("../data/users");
const { v4: uuidv4 } = require("uuid");
const bcrypt = require("bcrypt");
const registerSchema = require("../validation/auth.validation");
const generateToken = require("../utils/generateToken");
const AppError = require("../utils/appError");

// REGISTER USER
const register = async (req, res, next) => {
  try {
    const { name, email, password, role } = req.body;

    //  Check if user already exists
    const existingUser = users.find((u) => u.email === email);

    if (existingUser) {
      return next(new AppError("User already exists", 409));
    }

    //  Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    //  Create user
    const newUser = {
      id: uuidv4(),
      name,
      email,
      password: hashedPassword,
      role,
    };

    users.push(newUser);

    // Generate token
    const token = generateToken(newUser);

    // Response
    return res.status(201).json({
      message: "User registered successfully",
      user: {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
      },
      token,
    });
  } catch (err) {
    console.log(err);

    next(error);
  }
};

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    // Find user
    const user = users.find((u) => u.email === email);

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    //  Compare password
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return next(new AppError("Invalid credentials", 401));
    }

    // Generate token
    const token = generateToken(user);

    // Response
    return res.status(200).json({
      success: true,
      message: "Login successful",
      token,
      data: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  register,
  login,
};
