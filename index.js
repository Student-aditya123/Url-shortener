const express = require('express');
const { connectToMongoDB } = require('./connection');
const myrouter = require('./routes/urlrouter');

require('dotenv').config();
const app = express();
app.use(express.json());
app.use('/url', myrouter);
// const port = 8000;
// connectToMongoDB(process.env.)
const PORT = process.env.PORT || 8000;
const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
    throw new Error('MONGODB_URI is missing from .env file');
}
connectToMongoDB(MONGODB_URI)
    .then(() => {
        console.log('MongoDB connected successfully');

        app.listen(PORT, () => {
            console.log(`Server started on port ${PORT}`);
        });
    })
    .catch((error) => {
        console.error('MongoDB connection failed:', error);
        process.exit(1);
    });