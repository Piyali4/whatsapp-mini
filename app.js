const express = require('express'); 
const mongoose = require('mongoose');
const path = require("path");
const methodOverride = require('method-override');
const Chat = require('./models/chats.js')
const app = express();
const PORT = 3000;

// MongoDB URI
// This is the URI of the MongoDB database that we will use to store our data

const MONGO_URI = 'mongodb+srv://slogicmongo:CCkvI5k4yvX4leQ3@slogic.gcfa8dh.mongodb.net/whatsappmini';

// Connect to MongoDB
// This is the function that will connect to the MongoDB database

mongoose.connect(MONGO_URI)
  .then(() => {
    console.log('Connected to MongoDB');
  })
  .catch((err) => {
    console.log('Error connecting to MongoDB', err);
  });

// Set up EJS
// This is the function that will set up the EJS engine

  app.set ("views", path.join(__dirname, "views"));
  app.set('view engine', 'ejs');
  app.use(express.static(path.join(__dirname, "public")));

  // Middleware to parse form data

  app.use(express.urlencoded({ extended: true }));
  app.use(methodOverride('_method'));
  
  // index route - Display all chats

  app.get('/chats', async(req, res) => {
    try {
      let chats = await Chat.find();
      res.render("index.ejs", { chats });
    } catch (err) {
      console.log('Error fetching chats:', err);
      res.status(500).send('Error fetching chats');
    }
  });

  // New chat form route in the new.ejs file  

  app.get('/chats/new', (req, res) => {
    res.render("new.ejs");
  });

  // Create new chat route

  app.post('/chats', async(req, res) => {
    try {
      let{ message, sender, receiver } = req.body;
      let newChat = new Chat({
        message,
        sender,
        receiver,
        createdAt: new Date(),
        updatedAt: new Date()
      });
      await newChat.save();
      res.redirect('/chats');
    } catch (err) {
      console.log('Error creating chat:', err);
      res.status(500).send('Error creating chat');
    }
  });

  // Edit chat form route

  app.get('/chats/:id/edit', async(req, res) => {
    try {
      let{ id } = req.params;
      let chat = await Chat.findById(id);
      if (!chat) {
        return res.status(404).send('Chat not found');
      }
      res.render("edit.ejs", { chat });
    } catch (err) {
      console.log('Error fetching chat:', err);
      res.status(500).send('Error fetching chat');
    }
  });

  // Update chat route
  app.put('/chats/:id', async(req, res) => {
    try {
      const { id } = req.params;
      const { message, sender, receiver } = req.body;
      await Chat.findByIdAndUpdate(id, {
        message,
        sender,
        receiver,
        updatedAt: Date.now()
      });
      res.redirect('/chats');
    } catch (err) {
      console.log('Error updating chat:', err);
      res.status(500).send('Error updating chat');
    }
  });

  // Delete chat route
  app.delete('/chats/:id', async(req, res) => {
    try {
      const { id } = req.params;
      await Chat.findByIdAndDelete(id);
      res.redirect('/chats');
    } catch (err) {
      console.log('Error deleting chat:', err);
      res.status(500).send('Error deleting chat');
    }
  });

  app.get('/', (req, res) => {
    res.send('Hello World');
  });

  app.listen(PORT, () => {
    console.log('Server is running on port 3000');
  });
