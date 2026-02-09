import express from "express";
import ejs from "ejs";
import http from "http";
import path from "path";
import { fileURLToPath } from "url";
import { Server } from "socket.io";
import { log } from "console";

const app = express();

// Fix __dirname for ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 8000;

const server = http.createServer(app);
const io = new Server(server);



app.set("view engine", ejs);

// Static files
app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
    res.render("index.ejs");
});


// socket connection
io.on('connection', (socket) => {
  console.log('a user connected');

  socket.on("send-location", (data) => {
    io.emit("recieve-location", { id: socket?.id, ...data});
  });

  socket.on('disconnect', () => {
    console.log('user disconnected');
    io.emit("user-disconnected", socket.id);
  });
});


// const io = new Server(PORT);

server.listen(PORT, () => {
  console.log('server running at 8000');
});