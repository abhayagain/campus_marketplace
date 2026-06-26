const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const auth = require('../middleware/authMiddleware'); // Bring in our security guard!
const upload = require('../config/cloudinary');

// ==========================================
// Route: GET /api/products
// Purpose: Get all products (Public - anyone can view the feed)
// ==========================================
// ==========================================
// Route: GET /api/products
// Purpose: Get all products WITH Search & Filtering
// ==========================================
router.get('/', async (req, res) => {
    try {
        // 1. Create an empty query object. If no filters are applied, 
        // this stays empty, and MongoDB will just return everything.
        let query = {};

        // 2. Search Keyword Filter
        if (req.query.search) {
            // $regex allows for partial matches (so "iph" finds "iPhone")
            // $options: 'i' makes the search case-insensitive!
            query.title = { $regex: req.query.search, $options: 'i' };
        }

        // 3. Category Filter
        if (req.query.category) {
            // This expects an exact match for the category name
            query.category = req.query.category;
        }

        // 4. Execute the database search using our dynamic query object
        const products = await Product.find(query)
            .sort({ createdAt: -1 })
            .populate('seller', 'name email'); 
            
        res.json(products);
    } catch (error) {
        console.error(error.message);
        res.status(500).json({ message: 'Server Error' });
    }
});

// ==========================================
// Route: GET /api/products/recommend/:category
// Purpose: Suggest products based on category
// ==========================================
router.get('/recommend/:category', async (req, res) => {
    try {
        const recommendations = await Product.find({ 
            category: req.params.category 
        })
        .limit(3) // Only suggest 3 items
        .sort({ createdAt: -1 });
        
        res.json(recommendations);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
});

// ==========================================
// Route: POST /api/products
// Purpose: Create a new product (Private - must be logged in)
// ==========================================
// Notice how we put 'auth' in the middle? That triggers the security guard!
router.post('/', auth, upload.single('image'), async (req, res) => {
    try {
        console.log("FILE DATA:", req.file);

        const { title, description, price, category } = req.body;

        const imageUrl = req.file ? req.file.path : '';

        const newProduct = new Product({
            title,
            description,
            price,
            category,
            seller: req.user // The auth middleware attached the user's ID to req.user!
        });

        const product = await newProduct.save();
        res.status(201).json(product);
    } catch (error) {
        console.error(error.message);
        res.status(500).json({ message: 'Server Error' });
    }
});

// ==========================================
// Route: GET /api/products/:id
// Purpose: Get a single product by its unique database ID (Public)
// ==========================================
router.get('/:id', async (req, res) => {
    try {
        // req.params.id grabs the ID straight out of the URL string
        const product = await Product.findById(req.params.id).populate('seller', 'name email');
        
        if (!product) {
            return res.status(404).json({ message: 'Product not found' });
        }
        
        res.json(product);
    } catch (error) {
        console.error(error.message);
        // If the ID is malformed (wrong length/characters), MongoDB throws a specific error type
        if (error.kind === 'ObjectId') {
            return res.status(404).json({ message: 'Product not found' });
        }
        res.status(500).json({ message: 'Server Error' });
    }
});

// ==========================================
// Route: PUT /api/products/:id
// Purpose: Update a product listing (Private - Only the owner can update)
// ==========================================
router.put('/:id', auth, async (req, res) => {
    try {
        const { title, description, price, category } = req.body;

        // 1. Find the product first
        let product = await Product.findById(req.params.id);
        if (!product) {
            return res.status(404).json({ message: 'Product not found' });
        }

        // 2. Security Check: Make sure the logged-in user actually owns this product!
        // product.seller is a database object ID, so we must turn it into a string to compare it
        if (product.seller.toString() !== req.user) {
            return res.status(401).json({ message: 'User not authorized to update this item' });
        }

        // 3. Update the fields if they were provided in the request
        product.title = title || product.title;
        product.description = description || product.description;
        product.price = price || product.price;
        product.category = category || product.category;

        await product.save();
        res.json({ product, message: 'Listing updated successfully!' });

    } catch (error) {
        console.error(error.message);
        if (error.kind === 'ObjectId') {
            return res.status(404).json({ message: 'Product not found' });
        }
        res.status(500).json({ message: 'Server Error' });
    }
});

// ==========================================
// Route: DELETE /api/products/:id
// Purpose: Delete a product listing (Private - Only the owner can delete)
// ==========================================
router.delete('/:id', auth, async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) {
            return res.status(404).json({ message: 'Product not found' });
        }

        // Security Check: Make sure the logged-in user owns this product
        if (product.seller.toString() !== req.user) {
            return res.status(401).json({ message: 'User not authorized to delete this item' });
        }

        // Delete the product from the database
        await product.deleteOne();
        res.json({ message: 'Product removed successfully' });

    } catch (error) {
        console.error(error.message);
        if (error.kind === 'ObjectId') {
            return res.status(404).json({ message: 'Product not found' });
        }
        res.status(500).json({ message: 'Server Error' });
    }
});

// Put this back at the absolute bottom of the file!
module.exports = router;