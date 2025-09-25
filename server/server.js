const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");
const http = require("http");
const socketIo = require("socket.io");

// Load environment variables
dotenv.config();

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: "http://localhost:3000",
    methods: ["GET", "POST"],
  },
});

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use("/api/auth", require("./routes/auth"));
app.use("/api/users", require("./routes/users"));
app.use("/api/attendance", require("./routes/attendance"));
app.use("/api/discussions", require("./routes/discussions"));
app.use("/api/tasks", require("./routes/tasks"));
app.use("/api/reports", require("./routes/reports"));
app.use("/api/announcements", require("./routes/announcements"));

// Socket.io for real-time features
io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  // Join room for video calls
  socket.on("join-room", (roomId, userId) => {
    socket.join(roomId);
    socket.to(roomId).emit("user-connected", userId);

    socket.on("disconnect", () => {
      socket.to(roomId).emit("user-disconnected", userId);
    });
  });

  // Join discussion room
  socket.on("join-discussion", (discussionId) => {
    socket.join(`discussion-${discussionId}`);
    console.log(`User ${socket.id} joined discussion ${discussionId}`);
  });

  // Leave discussion room
  socket.on("leave-discussion", (discussionId) => {
    socket.leave(`discussion-${discussionId}`);
    console.log(`User ${socket.id} left discussion ${discussionId}`);
  });

  // Handle new discussion message/reply
  socket.on("new-message", async (data) => {
    try {
      const { discussionId, message, userId, userName } = data;

      // Save message to DB if needed (optional)
      // const Discussion = require("./models/Discussion");
      // await Discussion.findByIdAndUpdate(discussionId, {
      //   $push: { replies: { userId, content: message } }
      // });

      // Emit to all users in the discussion room
      io.to(`discussion-${discussionId}`).emit("newMessage", {
        discussionId,
        message,
        userId,
        userName,
        timestamp: new Date(),
      });
    } catch (error) {
      console.error("Error handling new message:", error);
    }
  });

  // Handle discussion updates
  socket.on("new-discussion", (discussion) => {
    socket.broadcast.emit("discussion-update", discussion);
  });

  // Handle task updates
  socket.on("task-update", (task) => {
    socket.broadcast.emit("task-updated", task);
  });

  // Handle attendance updates
  socket.on("attendance-update", (attendance) => {
    socket.broadcast.emit("attendance-updated", attendance);
  });

  // Handle announcement updates
  socket.on("announcement-update", (announcement) => {
    socket.broadcast.emit("announcement-updated", announcement);
  });

  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
  });
});

// MongoDB connection
mongoose
  .connect(process.env.MONGODB_URI || "mongodb://localhost:27017/qudratech", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("MongoDB connected successfully"))
  .catch((err) => console.error("MongoDB connection error:", err));

// Basic route
app.get("/", (req, res) => {
  res.json({ message: "QUDRATECH API Server is running!" });
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
