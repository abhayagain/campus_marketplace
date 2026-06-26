const express = require('express');
const router = express.Router();
const Message = require('../models/Message');
const auth = require('../middleware/authMiddleware');

// ==========================================
// Route: POST /api/messages
// Purpose: Save a new chat message to the database (Private)
// ==========================================
router.post('/', auth, async (req, res) => {
    try {
        const { receiverId, productId, text } = req.body;

        const newMessage = new Message({
            sender: req.user, // The logged-in user
            receiver: receiverId, // The person they are messaging
            product: productId, // The item they are discussing
            text: text
        });

        await newMessage.save();
        res.status(201).json(newMessage);
    } catch (error) {
        console.error(error.message);
        res.status(500).json({ message: 'Server Error' });
    }
});

// ==========================================
// Route: GET /api/messages/:productId/:otherUserId
// Purpose: Get chat history between two users for a specific product
// ==========================================
router.get('/:productId/:otherUserId', auth, async (req, res) => {
    try {
        // Find all messages about this product where the logged-in user 
        // is EITHER the sender OR the receiver
        const messages = await Message.find({
            product: req.params.productId,
            $or: [
                { sender: req.user, receiver: req.params.otherUserId },
                { sender: req.params.otherUserId, receiver: req.user }
            ]
        }).sort({ createdAt: 1 }); // Sort by oldest first (standard chat UI flow)

        res.json(messages);
    } catch (error) {
        console.error(error.message);
        res.status(500).json({ message: 'Server Error' });
    }
});

module.exports = router;