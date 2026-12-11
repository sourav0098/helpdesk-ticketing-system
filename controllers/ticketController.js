import Ticket from "../models/Ticket.js";
import User from "../models/User.js";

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

// Get Tickets By role
export const getTickets = async (req, res) => {
  try {
    // get pagination values from query parameters
    // check to see that we dont accept negative pages and limit value and max limit allowed is 50
    const page = Math.max(1, Number(req.query.page) || 1);
    const limit = Math.min(50, Math.max(1, Number(req.query.limit) || 10));

    // Get optional filters from query parameters to filter tkts based on status and priority
    const { status, priority } = req.query;

    // calculate how many tickets to skip
    const skip = (page - 1) * limit;

    // store the MongoDB query
    let filter = {};

    // customers can see only their own tickets
    if (req.user.role === "customer") {
      filter = { customer: req.user._id };
    }

    // agents can see only tickets assigned to them
    else if (req.user.role === "agent") {
      filter = { assignedTo: req.user._id };
    }
    // admins can see all tickets
    else if (req.user.role === "admin") {
      filter = {};
    }

    // Apply status filter if provided
    if (status) {
      filter.status = status;
    }

    // Apply priority filter if provided
    if (priority) {
      filter.priority = priority;
    }

    // Retrieve tickets matching the filter
    const tickets = await Ticket.find(filter)
      .populate("customer", "fname lname email")
      .populate("assignedTo", "fname lname email")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    // count total number of tkts matching the role in db
    const totalTickets = await Ticket.countDocuments(filter);

    // Return the tickets
    res.status(200).json({
      count: tickets.length,
      totalTickets,
      currentPage: page,
      totalPages: Math.ceil(totalTickets / limit),
      tickets,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to retrieve tickets",
      error: error.message,
    });
  }
};

// Get a single ticket by ID
export const getTicketById = async (req, res) => {
  try {
    const ticketId = req.params.id;

    // find ticket in db
    const ticket = await Ticket.findById(ticketId)
      .populate("customer", "fname lname email")
      .populate("assignedTo", "fname lname email");

    // Check whether the ticket exists
    if (!ticket) {
      return res.status(404).json({
        message: "Ticket not found",
      });
    }

    // Check whether the customer owns this ticket
    if (
      req.user.role === "customer" &&
      ticket.customer._id.toString() !== req.user._id.toString()
    ) {
      return res.status(403).json({
        message: "You do not have permission to view this ticket",
      });
    }

    // Check whether the ticket is assigned to this agent
    if (
      req.user.role === "agent" &&
      (!ticket.assignedTo ||
        ticket.assignedTo._id.toString() !== req.user._id.toString())
    ) {
      return res.status(403).json({
        message: "You do not have permission to view this ticket",
      });
    }

    // Return the ticket
    res.status(200).json({
      ticket,
    });
  } catch (error) {}
};

// Update a ticket
export const updateTicket = async (req, res) => {
  try {
    const ticketId = req.params.id;

    // Find the ticket
    const ticket = await Ticket.findById(ticketId);

    if (!ticket) {
      return res.status(404).json({
        message: "Ticket not found",
      });
    }

    // Customers can update only their own tickets
    if (
      req.user.role === "customer" &&
      ticket.customer.toString() !== req.user._id.toString()
    ) {
      return res.status(403).json({
        message: "You do not have permission to update this ticket",
      });
    }

    // Update allowed fields
    const { subject, description, status, priority } = req.body;

    if (subject !== undefined) ticket.subject = subject;
    if (description !== undefined) ticket.description = description;
    if (status !== undefined) ticket.status = status;
    if (priority !== undefined) ticket.priority = priority;

    await ticket.save();

    res.status(200).json({
      message: "Ticket updated successfully",
      ticket,
    });
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({
        message: "Invalid ticket ID",
      });
    }

    res.status(500).json({
      message: "Failed to update ticket",
      error: error.message,
    });
  }
};

// Delete a ticket
export const deleteTicket = async (req, res) => {
  try {
    const ticketId = req.params.id;

    // Find the ticket
    const ticket = await Ticket.findById(ticketId);

    if (!ticket) {
      return res.status(404).json({
        message: "Ticket not found",
      });
    }

    // Only admins can delete tickets
    if (req.user.role !== "admin") {
      return res.status(403).json({
        message: "Only admins can delete tickets",
      });
    }

    await ticket.deleteOne();

    res.status(200).json({
      message: "Ticket deleted successfully",
    });
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({
        message: "Invalid ticket ID",
      });
    }

    res.status(500).json({
      message: "Failed to delete ticket",
      error: error.message,
    });
  }
};

// Assign a ticket to an agent
export const assignTicket = async (req, res) => {
  try {
    const { agentId } = req.body;
    const ticketId = req.params.id;

    // Find the ticket
    const ticket = await Ticket.findById(ticketId);

    if (!ticket) {
      return res.status(404).json({
        message: "Ticket not found",
      });
    }

    // Find the user who will be assigned
    const agent = await User.findById(agentId);

    if (!agent || agent.role !== "agent") {
      return res.status(404).json({
        message: "Agent not found",
      });
    }

    // Assign the agent to the ticket
    ticket.assignedTo = agent._id;

    await ticket.save();

    res.status(200).json({
      message: "Ticket assigned successfully",
      ticket,
    });
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({
        message: "Invalid ticket or agent ID",
      });
    }

    res.status(500).json({
      message: "Failed to assign ticket",
      error: error.message,
    });
  }
};
