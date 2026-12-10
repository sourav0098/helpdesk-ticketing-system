import Ticket from "../models/Ticket.js";

// Create a new ticket
export const createTicket = async (req, res) => {
  try {
    // Get ticket details from the request body
    const { subject, description, priority, category } = req.body;

    // create a new tkt in the db
    const ticket = await Ticket.create({
      subject,
      description,
      priority,
      category,
      customer: req.user._id,
    });

    // Send the created tkt back to the client
    res.status(201).json({
      message: "Ticket created successfully",
      ticket,
    });
  } catch (err) {
    res.status(500).json({
      message: "Something went wrong",
      error: err.message,
    });
  }
};
