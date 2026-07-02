const router = require("express").Router();
const Announcement = require("../models/Announcement");
const Notification = require("../models/Notification");
const { verifyToken, verifyAdmin } = require("../middleware/authMiddleware");

// Onaylı duyurular — tüm üyeler görebilir
router.get("/", verifyToken, async (req, res) => {
  const announcements = await Announcement.find({ approved: true })
    .populate("author", "name role")
    .sort({ createdAt: -1 })
    .limit(50);
  res.json(announcements);
});

// Onay bekleyen duyurular (admin)
router.get("/pending", verifyAdmin, async (req, res) => {
  const pending = await Announcement.find({ approved: false })
    .populate("author", "name role")
    .sort({ createdAt: -1 });
  res.json(pending);
});

// Duyuru oluştur — admin ise direkt yayınlanır, üye ise onaya düşer
router.post("/", verifyToken, async (req, res) => {
  const { title, message } = req.body;
  if (!title || !message) {
    return res.status(400).json({ message: "Başlık ve mesaj zorunludur" });
  }

  const isAdmin = req.user.role === "admin";

  const announcement = await new Announcement({
    title,
    message,
    author: req.user.id,
    approved: isAdmin,
  }).save();

  if (!isAdmin) {
    await new Notification({
      type: "announcement_approval",
      message: `${req.user.name} bir duyuru paylaştı: "${title}". Onayınız bekleniyor.`,
      user: req.user.id,
    }).save();
  }

  res.status(201).json({
    message: isAdmin
      ? "Duyuru yayınlandı"
      : "Duyurunuz alındı, admin onayından sonra yayınlanacak",
    announcement,
  });
});

// Duyuru onayla (admin)
router.put("/:id/approve", verifyAdmin, async (req, res) => {
  const announcement = await Announcement.findByIdAndUpdate(
    req.params.id,
    { approved: true },
    { new: true }
  ).populate("author", "name role");
  if (!announcement) return res.status(404).json({ message: "Duyuru bulunamadı" });
  res.json({ message: "Duyuru onaylandı ve yayınlandı", announcement });
});

// Duyuru sil / reddet (admin)
router.delete("/:id", verifyAdmin, async (req, res) => {
  const announcement = await Announcement.findByIdAndDelete(req.params.id);
  if (!announcement) return res.status(404).json({ message: "Duyuru bulunamadı" });
  res.json({ message: "Duyuru silindi" });
});

module.exports = router;
