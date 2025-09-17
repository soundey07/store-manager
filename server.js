// Import necessary modules
const express = require('express');
const path = require('path');
const cors = require('cors');

// Create an Express application
const app = express();
const PORT = 3000;

// --- Middleware ---
// Enable Cross-Origin Resource Sharing (CORS) to allow frontend to communicate with the backend
app.use(cors());
// Enable parsing of JSON bodies in requests
app.use(express.json());
// Serve static files (like index.html) from the 'public' directory
app.use(express.static(path.join(__dirname, 'public')));

// --- In-Memory Database ---
// For simplicity, we'll store inventory data in a variable.
// In a real-world app, you would use a database like MongoDB, PostgreSQL, or a file-based DB.
let inventory = [
    { id: 1, name: 'Laptop', quantity: 15, price: 1200.50 },
    { id: 2, name: 'Mouse', quantity: 50, price: 25.00 },
    { id: 3, name: 'Keyboard', quantity: 30, price: 75.75 },
    { id: 4, name: 'Monitor', quantity: 25, price: 300.00 }
];
let currentId = 5;

// --- API Routes ---

// GET /api/inventory - Get all inventory items
app.get('/api/inventory', (req, res) => {
    res.json(inventory);
});

// POST /api/inventory - Add a new inventory item
app.post('/api/inventory', (req, res) => {
    const { name, quantity, price } = req.body;
    if (!name || quantity === undefined || price === undefined) {
        return res.status(400).json({ message: 'Name, quantity, and price are required.' });
    }
    const newItem = {
        id: currentId++,
        name,
        quantity: parseInt(quantity, 10),
        price: parseFloat(price)
    };
    inventory.push(newItem);
    res.status(201).json(newItem);
});

// PUT /api/inventory/:id - Update an existing item
app.put('/api/inventory/:id', (req, res) => {
    const itemId = parseInt(req.params.id, 10);
    const { name, quantity, price } = req.body;
    const itemIndex = inventory.findIndex(item => item.id === itemId);

    if (itemIndex === -1) {
        return res.status(404).json({ message: 'Item not found' });
    }

    // Update item properties if they are provided in the request
    const updatedItem = { ...inventory[itemIndex] };
    if (name !== undefined) updatedItem.name = name;
    if (quantity !== undefined) updatedItem.quantity = parseInt(quantity, 10);
    if (price !== undefined) updatedItem.price = parseFloat(price);

    inventory[itemIndex] = updatedItem;
    res.json(updatedItem);
});

// DELETE /api/inventory/:id - Delete an item
app.delete('/api/inventory/:id', (req, res) => {
    const itemId = parseInt(req.params.id, 10);
    const itemIndex = inventory.findIndex(item => item.id === itemId);

    if (itemIndex === -1) {
        return res.status(404).json({ message: 'Item not found' });
    }

    inventory.splice(itemIndex, 1);
    // No content to send back, just a success status
    res.status(204).send();
});


// --- Start Server ---
app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server is running on http://localhost:${PORT}`);
    console.log(`Access it from other devices on your network at http://<your-local-ip>:${PORT}`);
});
