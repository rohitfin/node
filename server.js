console.log("🙏 JAI SIYA RAM");

import dotenv from 'dotenv';
dotenv.config(); // Load environment variables from .env file

import dbConnection from './config/dbConnection.js'
dbConnection(); // ✅ Connect to MongoDB

import express from 'express';
import chalk from 'chalk';
import greet from './greet.js';
import userRoute from './routes/userRoute.js';
import contactRoute from './routes/contactRoute.js';
import errorHandler from './middleware/errorHandler.js';

// Handle unhandled promise rejections and uncaught exceptions
process.on('unhandledRejection', (reason, promise) => {
  console.error('🛑 Unhandled Rejection:', reason);
});
process.on('uncaughtException', (err) => {
  console.error('🛑 Uncaught Exception:', err);
});

const app = express();
const PORT = process.env.PORT || 5000;

const message = greet("Mike Tyson");
// console.log(chalk.blue("👋 Greeted:", message));

// Middleware
app.use(express.json()); // For JSON request bodies
app.use(express.urlencoded({ extended: true })); // For form submissions
app.use(errorHandler);

// Routes
app.get('/', (req, res) => {
  res.send('🏠 Welcome to Home Page!');
});

app.get('/about', (req, res) => {
  res.send('📄 This is About Page');
});

app.post('/json', (req, res) => {
  console.log('JSON Body:', req.body);
  res.send(`Received JSON: ${JSON.stringify(req.body)}`);
});

app.post('/form', (req, res) => {
  console.log('Form Body:', req.body);
  res.send(`Received Form: ${JSON.stringify(req.body)}`);
});

// routes file
app.use('/user', userRoute);
app.use('/contact', contactRoute);

// Catch-all route (404)
app.use((req, res) => {
  console.log(`404 for URL: ${req.originalUrl}`);
  res.status(404).send('❌ Page Not Found');
});

// Start server
app.listen(PORT, () => {
  console.log(chalk.green(`✅ Server running at http://localhost:${PORT}`));
});