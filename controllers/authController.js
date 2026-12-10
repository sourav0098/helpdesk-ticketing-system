import bcrypt from "bcryptjs";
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
