const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');
const http = require('http'); // <--- Built-in Node module
const { Server } = require('socket.io');


dotenv.config();
connectDB();

const app = express();

app.use(cors());
app.use(express.json());

// ==========================================
// Socket.io Setup
// ==========================================
// 1. Create a raw HTTP server using our Express app
const server = http.createServer(app);

// 2. Attach Socket.io to that server
const io = new Server(server, {
    cors: {
        origin: "*", // Allow any frontend to connect (we'll lock this down later)
        methods: ["GET", "POST"]
    }
});

// 3. Listen for real-time connections
io.on('connection', (socket) => {
    console.log(`🔌 User Connected: ${socket.id}`);

    // Listen for a custom event we'll call "send_message"
    socket.on('send_message', (data) => {
        console.log("📨 Message received on server:", data);
        
        // Broadcast that message to everyone else connected
        socket.broadcast.emit('receive_message', data);
    });

    // Detect when someone closes the app
    socket.on('disconnect', () => {
        console.log(`❌ User Disconnected: ${socket.id}`);
    });
});

// ==========================================
// Routes
// ==========================================
app.use('/api/auth', require('./routes/auth')); 
app.use('/api/products', require('./routes/products'));
app.use('/api/users', require('./routes/users'));
app.use('/api/messages', require('./routes/messages'));

// ==========================================
// Start Server
// ==========================================
const PORT = process.env.PORT || 5000;

// IMPORTANT: We now use server.listen() instead of app.listen() !!
server.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});