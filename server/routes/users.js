const express = require('express');
const router = express.Router();
const User = require('../models/User');
const auth = require('../middleware/authMiddleware');

// ==========================================
// Route: POST /api/users/wishlist/:productId
// Purpose: Toggle a product in the wishlist (Private)
// ==========================================
router.post('/wishlist/:productId', auth, async (req, res) => {
    try {
        const user = await User.findById(req.user);
        const productId = req.params.productId;

        // Check if the product is already in the array
        const isFavorited = user.wishlist.includes(productId);

        if (isFavorited) {
            // If it's already there, remove it (Unlike)
            user.wishlist = user.wishlist.filter(id => id.toString() !== productId);
            await user.save();
            return res.json({ message: 'Removed from wishlist', wishlist: user.wishlist });
        } else {
            // If it's not there, add it (Like)
            user.wishlist.push(productId);
            await user.save();
            return res.json({ message: 'Added to wishlist', wishlist: user.wishlist });
        }
    } catch (error) {
        console.error(error.message);
        res.status(500).json({ message: 'Server Error' });
    }
});

// ==========================================
// Route: GET /api/users/wishlist
// Purpose: Get the logged-in user's populated wishlist (Private)
// ==========================================
router.get('/wishlist', auth, async (req, res) => {
    try {
        // .populate() turns the raw Product IDs into actual Product objects!
        const user = await User.findById(req.user).populate('wishlist');
        res.json(user.wishlist);
    } catch (error) {
        console.error(error.message);
        res.status(500).json({ message: 'Server Error' });
    }
});

module.exports = router;