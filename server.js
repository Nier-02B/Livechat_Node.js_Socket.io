import express from 'express';
import { createServer } from 'http';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { Server } from 'socket.io';

const app = express();
const server = createServer(app);
const io = new Server(server);


const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);


app.use(express.static(join(__dirname, 'public')));

io.on('connection', (socket) => {
  console.log('A user connected');

  socket.on('set username', (username) => {
    socket.username = username;
    console.log(`Username set: ${username}`);
  });

  socket.on('chat message', (msg) => {
    io.emit('chat message', {
      user: socket.username || 'Anonymous',
      text: msg,
    });
  });

  socket.on('file message', (msg) => {
    io.emit('file message', {
      user: socket.username || 'Anonymous',
      text: msg,
    });
  });
  socket.on('disconnect', () => {
    console.log('A user disconnected');
  });
});

const PORT = process.env.PORT || 9999;
server.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

