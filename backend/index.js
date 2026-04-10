import { createServer } from "http";
import express from "express";
import { Server } from "socket.io";

const app = express();
const server = createServer(app);
const io = new Server(server, {
  cors: {
    origin: ["http://localhost:5173"],
  },
});

const PORT = 3000;

//handle socket io
io.on("connection", (socket) => {
  console.log("User connected", socket.id);

  socket.on("send_message", (message) => {
    console.log(message);

    io.emit("receive_message", message);
  });

  socket.on("disconnect", () => {
    console.log("User disconnected", socket.id);
  });
});

app.get("/health", (req, res) => {
  res.json({ status: 200, message: "Server is running" });
});

server.listen(PORT, () => console.log(`Server started at port: ${PORT}`));
