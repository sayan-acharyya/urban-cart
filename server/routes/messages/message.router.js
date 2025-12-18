import express from "express";
import { getAllMessages, sendMessage } from "../../controllers/message/message.controller.js";
 

const router = express.Router();

// Send a message
router.post("/send-message", sendMessage);

// Get all messages (for admin)
router.get("/messages", getAllMessages);

export default router;
