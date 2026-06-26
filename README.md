# Campus Marketplace

A full-stack web application designed for students to buy, sell, and chat about products on campus.

## Tech Stack
* **Frontend:** React, Vite, Axios, React Router
* **Backend:** Node.js, Express, Socket.io
* **Database:** MongoDB (Mongoose)
* **Storage:** Cloudinary (for image uploads)

## Features
* Secure JWT Authentication
* Product CRUD with Image Uploads
* Real-time Chat functionality
* Search and Filtering
* Wishlist management

## How to Run
1. Clone the repository.
2. Run `npm install` in both the `/server` and `/client` folders.
3. Create a `.env` file with your `MONGO_URI`, `JWT_SECRET`, and `CLOUDINARY_` keys.
4. Run `node index.js` in `/server` and `npm run dev` in `/client`.
