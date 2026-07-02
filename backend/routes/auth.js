const router = require("express").Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const Notification = require("../models/Notification");

const MONTHS = [
  "Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran",
  "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık",
];

// REGISTER — üye onay bekleyen olarak oluşturulur, admin'e bildirim düşer
router.post("/register", async (req, res) => {
  try {
    const { name, email, password, goldMonth, goldDay } = req.body;

    if (!name || !email || !password || !goldMonth || !goldDay) {
      return res.status(400).json({ message: "Tüm alanlar zorunludur" });
    }

    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(400).json({ message: "Bu e-posta zaten kayıtlı" });
    }

    // Aynı aya kayıtlı başka onaylı üye var mı? (her ay bir kişinin günü)
    const monthTaken = await User.findOne({ goldMonth, approved: true, role: "user" });
    if (monthTaken) {
      return res.status(400).json({
        message: `${MONTHS[goldMonth - 1]} ayı ${monthTaken.name} adına kayıtlı. Lütfen başka bir ay seçin.`,
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await new User({
      name,
      email,
      password: hashedPassword,
      goldMonth,
      goldDay,
    }).save();

    await new Notification({
      type: "user_approval",
      message: `${name} üyelik başvurusu yaptı (${goldDay} ${MONTHS[goldMonth - 1]}). Onayınız bekleniyor.`,
      user: user._id,
    }).save();

    res.status(201).json({
      message: "Kayıt alındı. Üyeliğiniz admin onayından sonra aktif olacak.",
    });
  } catch (err) {
    res.status(500).json({ message: "Kayıt sırasında bir hata oluştu" });
  }
});

// LOGIN
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "Kullanıcı bulunamadı" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Şifre hatalı" });

    if (!user.approved) {
      return res.status(403).json({ message: "Üyeliğiniz henüz admin tarafından onaylanmadı" });
    }

    const token = jwt.sign(
      { id: user._id, role: user.role, name: user.name },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    const { password: _, ...safeUser } = user.toObject();
    res.json({ token, user: safeUser });
  } catch (err) {
    res.status(500).json({ message: "Giriş sırasında bir hata oluştu" });
  }
});

module.exports = router;
