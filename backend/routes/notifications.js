const router = require("express").Router();
const Notification = require("../models/Notification");
const { verifyAdmin } = require("../middleware/authMiddleware");

// Bildirimleri listele (admin)
router.get("/", verifyAdmin, async (req, res) => {
  const notifications = await Notification.find()
    .populate("user", "name email goldMonth goldDay approved")
    .sort({ createdAt: -1 })
    .limit(50);
  res.json(notifications);
});

// Tek bildirimi okundu işaretle (admin)
router.put("/:id/read", verifyAdmin, async (req, res) => {
  const notification = await Notification.findByIdAndUpdate(
    req.params.id,
    { read: true },
    { new: true }
  );
  if (!notification) return res.status(404).json({ message: "Bildirim bulunamadı" });
  res.json(notification);
});

// Tümünü okundu işaretle (admin)
router.put("/read-all", verifyAdmin, async (req, res) => {
  await Notification.updateMany({ read: false }, { read: true });
  res.json({ message: "Tüm bildirimler okundu olarak işaretlendi" });
});

module.exports = router;
