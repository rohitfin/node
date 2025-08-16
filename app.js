
console.log("🙏 JAI SIYA RAM");


import os from 'os';
import path from 'path';
import http from 'http';
import { fileURLToPath } from 'url';

import chalk from 'chalk'; // for colored console output
import express from 'express';
// import multer from 'multer'; // for file uploads
// import mongoose from 'mongoose'; // for MongoDB connection

import greet from './greet.js'; // must include .js extension in ESM
import userRoute from './routes/userRoute.js';

// import dotenv from 'dotenv'; // for environment variables
// dotenv.config()

// const app = express();
const PORT =  5000; //process.env.PORT ||

const message = greet("Mike Tyson");
// console.log(message);

function logStatus(status) {
  if (status === 'success') {
    console.log(chalk.green.bold('✔ Success'));
  } else if (status === 'error') {
    console.log(chalk.red.bold('✖ Error'));
  } else {
    console.log(chalk.yellow('⚠ Warning'));
  }
}



/** CommonJS
 const greet = require('./greet');
  const message = greet("Raja");
  console.log(message);

  const  os = require("os");
  const path = require("path");

  console.log("User name ", os.userInfo());
  console.log("User name ", os.userInfo().username);

  const fullPath = path.join(__dirname, 'folder', 'file.txt');
  console.log(fullPath);
 */

  // Create a server
  const app = http.createServer((req, res) => {
      if (req.url === '/') {
          res.writeHead(200, { 'Content-Type': 'text/plain' });
          res.end('🏠 Welcome to Home Page');
      } else if (req.url === '/about') {
          res.writeHead(200, { 'Content-Type': 'text/plain' });
          res.end('📄 This is About Page');
      } else {
          res.writeHead(404, { 'Content-Type': 'text/plain' });
          res.end('❌ Page Not Found');
      }
  });

// Middleware
// app.use(express.json());

// ✅ Middleware to parse form data (urlencoded)
// app.use(express.urlencoded({ extended: true })); // file upload not supported ( x-www-form-urlencoded - postman )

// POST route: JSON body
app.post('/json', (req, res) => {
  console.log('JSON Body:', req.body);
  res.send(`Received JSON: ${JSON.stringify(req.body)}`);
});

// POST route: Form data - file upload not supported
app.post('/form', (req, res) => {
  console.log('Form Body:', req.body);
  res.send(`Received Form: ${JSON.stringify(req.body)}`);
});






// app.get('api/first', (req, res)=>{
//   res.send("👌My First Api is Working");
// })

// Home Route
app.get('/', (req, res) => {
  res.send('🏠 Welcome to Home Page');
});

// About Route
app.get('/about', (req, res) => {
  res.send('📄 This is About Page');
});

// user routing
app.use('/user', userRoute);
// app.use('/user', require("./routes/userRoute.js")); //


/**

  // Connect to local MongoDB
  mongoose.connect('mongodb://localhost:27017/myApp', {
    useNewUrlParser: true,
    useUnifiedTopology: true
  }).then(() => {
    console.log('✅ MongoDB Connected!!');
  }).catch((err) => {
    console.error('❌ MongoDB Error:', err);
  });

  // Mongoose schema and model
  const userSchema = new mongoose.Schema({
    name: String,
    email: String
  });
  const User = mongoose.model('User', userSchema);

 */


// POST /users route to save user data
app.post('/users', async (req, res) => {
  try {
    const user = new User(req.body);
    await user.save();
    res.status(201).json({ message: '✅ User saved', user });
  } catch (err) {
    res.status(500).json({ message: '❌ Error saving user', error: err });
  }
});
























process.on('unhandledRejection', err => console.error('Unhandled Rejection:', err));
process.on('uncaughtException', err => console.error('Uncaught Exception:', err));



// Catch-All Route
app.use((req, res) => {
  res.status(404).send('❌ Page Not Found');
});

// Start server
app.listen(PORT, () => {
  console.log(chalk.green(`✅ Server is running at http://localhost:${PORT}`));
});

