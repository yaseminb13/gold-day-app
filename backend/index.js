const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bcrypt = require("bcryptjs");
require("dotenv").config();

const authRoutes = require("./routes/auth");
const memberRoutes = require("./routes/members");
const notificationRoutes = require("./routes/notifications");
const announcementRoutes = require("./routes/announcements");
const User = require("./models/User");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/members", memberRoutes);
app.use("/api/notifications", notificationRoutes);
app.use("/api/announcements", announcementRoutes);

// İlk çalıştırmada varsayılan admin hesabı oluştur
const seedAdmin = async () => {
  const exists = await User.findOne({ role: "admin" });
  if (exists) return;

  await new User({
    name: "Admin",
    email: "admin@gold.com",
    password: await bcrypt.hash("admin123", 10),
    role: "admin",
    approved: true,
    goldMonth: 1,
    goldDay: 1,
  }).save();
  console.log("Varsayılan admin oluşturuldu: admin@gold.com / admin123");
};

mongoose
  .connect(process.env.MONGO_URL)
  .then(() => {
    console.log("MongoDB connected");
    seedAdmin().catch(console.log);
  })
  .catch((err) => console.log(err));

app.listen(5000, () => console.log("Server running"));
