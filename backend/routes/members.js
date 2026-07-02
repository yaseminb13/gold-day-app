const router = require("express").Router();
const User = require("../models/User");
const { verifyToken, verifyAdmin } = require("../middleware/authMiddleware");

// Onaylı üyeler — takvimde gösterilir
router.get("/", verifyToken, async (req, res) => {
  const members = await User.find({ approved: true, role: "user" })
    .select("name email goldMonth goldDay role")
    .sort({ goldMonth: 1 });
  res.json(members);
});

// Onay bekleyen üyeler (admin)
router.get("/pending", verifyAdmin, async (req, res) => {
  const pending = await User.find({ approved: false })
    .select("name email goldMonth goldDay createdAt")
    .sort({ createdAt: -1 });
  res.json(pending);
});

// Üye onayla (admin)
router.put("/:id/approve", verifyAdmin, async (req, res) => {
  const member = await User.findById(req.params.id);
  if (!member) return res.status(404).json({ message: "Üye bulunamadı" });

  const monthTaken = await User.findOne({
    goldMonth: member.goldMonth,
    approved: true,
    role: "user",
    _id: { $ne: member._id },
  });
  if (monthTaken) {
    return res.status(400).json({
      message: `Bu ay ${monthTaken.name} adına kayıtlı, üye onaylanamadı.`,
    });
  }

  member.approved = true;
  await member.save();
  res.json({ message: `${member.name} onaylandı`, member });
});

// Üye reddet / sil (admin)
router.delete("/:id", verifyAdmin, async (req, res) => {
  const member = await User.findByIdAndDelete(req.params.id);
  if (!member) return res.status(404).json({ message: "Üye bulunamadı" });
  res.json({ message: `${member.name} silindi` });
});

module.exports = router;
