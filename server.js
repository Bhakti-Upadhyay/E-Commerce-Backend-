require('dotenv').config();
const express = require('express');
const connectDB = require('./config/db');

const app = express();

// Connect MongoDB
connectDB();

app.use(express.json());

const orderRoutes = require('./routes/orderRoutes');
app.use('/api/orders', orderRoutes);

app.get('/', (req, res) => {
    res.send("Server Running...");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});