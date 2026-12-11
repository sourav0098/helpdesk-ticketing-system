import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";

export const registerUser = async (req, res) => {
  try {
    const { fname, lname, email, password } = req.body;

    // check if a user is already registered with same email
    const exisitingUser = await User.findOne({ email });

    if (exisitingUser) {
      return res.status(409).json({
        message: "Email is already registered",
      });
    }

    // hash the password before storing in db
    const hashedPassword = await bcrypt.hash(password, 12);

    // create a new user in db
    const user = await User.create({
      fname,
      lname,
      email,
      password: hashedPassword,
    });

    // send the newly created user back to client
    res.status(201).json({
      message: "User registered successfully",
      user: {
        id: user._id,
        fname: user.fname,
        lname: user.lname,
        email: user.email,
        role: user.role,
      },
    });
  } catch (err) {
    res.status(500).json({
      message: "Registration failed",
      error: error.message,
    });
  }
};

// Login an existing user
export const loginUser = async (req, res) => {
  try {
    // Get login credentials
    const { email, password } = req.body;

    // Find user by email
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    // Compare entered password with stored hashed password
    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    // Generate JWT token
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET_KEY, {
      expiresIn: "1d",
    });

    // Send token and user details to the client
    res.status(200).json({
      message: "Login successful",
      token,
      user: {
        id: user._id,
        fname: user.fname,
        lname: user.lname,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    res.status(500).json({
      message: "Login failed",
      error: error.message,
    });
  }
};

// Get all agents
export const getAgents = async (req, res) => {
  try {
    const agents = await User.find({ role: "agent" }).select(
      "fname lname email",
    );

    res.status(200).json({
      count: agents.length,
      agents,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to retrieve agents",
      error: error.message,
    });
  }
};
