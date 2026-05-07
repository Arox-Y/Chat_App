const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');

const app = express();
app.use(cors());

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: /^http:\/\/localhost(:\d+)?$/,
    methods: ['GET', 'POST'],
  },
});

// Keep last 50 messages in memory so new joiners see recent history
const messageHistory = [];

io.on('connection', (socket) => {
  console.log(`User connected: ${socket.id}`);

  socket.emit('message_history', messageHistory);

  socket.on('send_message', (message) => {
    messageHistory.push(message);
    if (messageHistory.length > 50) messageHistory.shift();
    io.emit('receive_message', message);
  });

  socket.on('disconnect', () => {
    console.log(`User disconnected: ${socket.id}`);
  });
});

const PORT = 3001;
server.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
