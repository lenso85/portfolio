import { createContact as saveContact } from "../models/Contact.js";

export const createContact = async (req, res) => {
  try {
    const { name, email, company, service, budget, message } = req.body;

    if (!name || !email || !service || !message) {
      return res.status(400).json({
        success: false,
        message: "Please fill in all required fields.",
      });
    }

    const contact = await saveContact({
      name,
      email,
      company,
      service,
      budget,
      message,
    });

    return res.status(201).json({
      success: true,
      message: "Your message was submitted successfully!",
      contact,
    });
  } catch (error) {
    console.error("Contact error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to submit your message.",
    });
  }
};