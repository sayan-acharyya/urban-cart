import Message from "../../models/Message.js";

 

// Controller to send/save a message
export const sendMessage = async (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({
      success: false,
      message: "All fields (name, email, message) are required.",
    });
  }

  try {
    const newMessage = new Message({ name, email, message });
    await newMessage.save();

    res.status(201).json({
      success: true,
      message: "Message submitted successfully!",
      data: newMessage,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Server error while sending message.",
    });
  }
};

// Controller to get all messages
export const getAllMessages = async (req, res) => {
  try {
    const messages = await Message.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      data: messages,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Server error while fetching messages.",
    });
  }
};
