require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const path = require("path");

const authRoutes = require("./routes/auth");
const studentRoutes = require("./routes/student");
const wardenRoutes = require("./routes/warden");
const visitorRoutes = require("./routes/visitor");
const movementRoutes = require("./routes/movement");
const attendanceRoutes = require("./routes/attendance");
const noticeRoutes = require("./routes/notice");
const leaveRoutes = require("./routes/leave");
const paymentRoutes = require("./routes/payment");
const staffRoutes = require("./routes/staff");
const complaintRoutes = require("./routes/complaint");
const tenderRoutes = require("./routes/tender");
const amenityRoutes = require("./routes/amenity");
const electionRoutes = require("./routes/election");
const documentRoutes = require("./routes/document");
const medicalRoutes = require("./routes/medical");

const app = express();

app.use(cors());
app.use(express.json());

// Database Connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("Connected to MongoDB established"))
  .catch((err) => console.error("MongoDB connection error:", err));

// Routes
app.use("/api", authRoutes);
app.use("/api/student", studentRoutes);
app.use("/api/warden", wardenRoutes);
app.use("/api/visitor", visitorRoutes);
app.use("/api/movement", movementRoutes);
app.use("/api/attendance", attendanceRoutes);
app.use("/api/notice", noticeRoutes);
app.use("/api/leave", leaveRoutes);
app.use("/api/payment", paymentRoutes);
app.use("/api/staff", staffRoutes);
app.use("/api/complaint", complaintRoutes);
app.use("/api/tender", tenderRoutes);
app.use("/api/amenity", amenityRoutes);
app.use("/api/election", electionRoutes);
app.use("/api/document", documentRoutes);
app.use("/api/medical", medicalRoutes);
app.use("/api/notice", noticeRoutes);

// ── Serve Frontend for Production ─────────────────────────────────────────
app.use(express.static(path.join(__dirname, "../frontend/build")));

app.use((req, res) => {
  res.sendFile(path.join(__dirname, "../frontend/build", "index.html"));
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});