import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  Box,
  Typography,
  Paper,
  Chip,
  Avatar,
  Alert,
  Button,
  Stack,
  TextField,
  Skeleton,
} from "@mui/material";
import CampaignRoundedIcon from "@mui/icons-material/CampaignRounded";
import CheckRoundedIcon from "@mui/icons-material/CheckRounded";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import SendRoundedIcon from "@mui/icons-material/SendRounded";
import StarRoundedIcon from "@mui/icons-material/StarRounded";
import HourglassTopRoundedIcon from "@mui/icons-material/HourglassTopRounded";
import {
  fetchAnnouncements,
  fetchPendingAnnouncements,
  createAnnouncement,
  approveAnnouncement,
  deleteAnnouncement,
  clearAnnouncementMessages,
} from "../features/announcements/announcementsSlice";
import { fetchMembers } from "../features/members/membersSlice";
import { MONTHS } from "../constants";

// Bugünden sonraki en yakın altın gününün sahibini bul
const findNextGoldDay = (members) => {
  if (!members.length) return null;
  const now = new Date();
  const today = (now.getMonth() + 1) * 100 + now.getDate();

  const sorted = [...members].sort(
    (a, b) => a.goldMonth * 100 + a.goldDay - (b.goldMonth * 100 + b.goldDay)
  );
  return sorted.find((m) => m.goldMonth * 100 + m.goldDay >= today) || sorted[0];
};

const formatDate = (dateStr) =>
  new Date(dateStr).toLocaleDateString("tr-TR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

export default function Announcements() {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { list, pending, loading, error, actionMessage } = useSelector(
    (state) => state.announcements
  );
  const members = useSelector((state) => state.members.list);
  const isAdmin = user?.role === "admin";

  const [form, setForm] = useState({ title: "", message: "" });

  useEffect(() => {
    dispatch(fetchAnnouncements());
    dispatch(fetchMembers());
    if (isAdmin) dispatch(fetchPendingAnnouncements());
    return () => dispatch(clearAnnouncementMessages());
  }, [dispatch, isAdmin]);

  const nextGoldDay = findNextGoldDay(members);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await dispatch(createAnnouncement(form));
    if (!result.error) setForm({ title: "", message: "" });
  };

  return (
    <Box>
      <Typography variant="h4" sx={{ mb: 0.5 }}>
        Duyurular
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 4 }}>
        {isAdmin
          ? "Duyuru yayınlayın, üyelerin duyurularını onaylayın"
          : "Duyuruları takip edin — duyurunuz admin onayından sonra yayınlanır"}
      </Typography>

      {error && (
        <Alert severity="error" sx={{ mb: 2, borderRadius: 2 }} onClose={() => dispatch(clearAnnouncementMessages())}>
          {error}
        </Alert>
      )}
      {actionMessage && (
        <Alert severity="success" sx={{ mb: 2, borderRadius: 2 }} onClose={() => dispatch(clearAnnouncementMessages())}>
          {actionMessage}
        </Alert>
      )}

      {/* Sıradaki altın günü bandı */}
      {nextGoldDay && (
        <Paper
          elevation={0}
          sx={{
            p: 3,
            mb: 4,
            borderRadius: 4,
            display: "flex",
            alignItems: "center",
            gap: 2.5,
            color: "#fff",
            background: "linear-gradient(120deg, #1F1D1A 0%, #4A3A10 55%, #B8860B 140%)",
            boxShadow: "0 16px 40px rgba(184,134,11,0.25)",
          }}
        >
          <Avatar
            sx={{
              width: 56,
              height: 56,
              background: "linear-gradient(135deg, #E8C767, #B8860B)",
            }}
          >
            <StarRoundedIcon fontSize="large" />
          </Avatar>
          <Box>
            <Typography variant="overline" sx={{ color: "#E8C767", letterSpacing: 2 }}>
              Sıradaki Altın Günü
            </Typography>
            <Typography variant="h5" sx={{ color: "#F5E9C9" }}>
              {nextGoldDay.goldDay} {MONTHS[nextGoldDay.goldMonth - 1]} — {nextGoldDay.name}
            </Typography>
          </Box>
        </Paper>
      )}

      {/* Duyuru oluşturma formu */}
      <Paper elevation={0} sx={{ p: 3, mb: 4, borderRadius: 4, border: "1px solid #EFE7D3" }}>
        <Stack direction="row" alignItems="center" gap={1} sx={{ mb: 2 }}>
          <CampaignRoundedIcon sx={{ color: "#B8860B" }} />
          <Typography variant="h6">
            {isAdmin ? "Duyuru Yayınla" : "Duyuru Öner"}
          </Typography>
        </Stack>

        <form onSubmit={handleSubmit}>
          <TextField
            fullWidth
            label="Başlık"
            margin="normal"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
          />
          <TextField
            fullWidth
            multiline
            minRows={3}
            label="Mesaj"
            margin="normal"
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
          />
          <Button
            type="submit"
            variant="contained"
            startIcon={<SendRoundedIcon />}
            disabled={!form.title || !form.message}
            sx={{
              mt: 2,
              background: "linear-gradient(135deg, #D4A72C, #B8860B)",
              boxShadow: "0 8px 20px rgba(184,134,11,0.35)",
            }}
          >
            {isAdmin ? "Yayınla" : "Onaya Gönder"}
          </Button>
        </form>
      </Paper>

      {/* Onay bekleyen duyurular (admin) */}
      {isAdmin && pending.length > 0 && (
        <Paper elevation={0} sx={{ p: 3, mb: 4, borderRadius: 4, border: "1px solid #E8C767" }}>
          <Stack direction="row" alignItems="center" gap={1} sx={{ mb: 2 }}>
            <HourglassTopRoundedIcon sx={{ color: "#B8860B" }} />
            <Typography variant="h6">Onay Bekleyen Duyurular</Typography>
            <Chip label={pending.length} size="small" color="warning" />
          </Stack>

          <Stack gap={2}>
            {pending.map((a) => (
              <Box
                key={a._id}
                sx={{
                  p: 2,
                  borderRadius: 3,
                  background: "linear-gradient(135deg, #FFFDF5, #FBF3DC)",
                  border: "1px solid #EFE7D3",
                }}
              >
                <Typography fontWeight={700}>{a.title}</Typography>
                <Typography variant="body2" sx={{ mb: 1 }}>
                  {a.message}
                </Typography>
                <Stack direction="row" alignItems="center" justifyContent="space-between">
                  <Typography variant="caption" color="text.secondary">
                    {a.author?.name} • {formatDate(a.createdAt)}
                  </Typography>
                  <Box>
                    <Button
                      size="small"
                      variant="contained"
                      color="success"
                      startIcon={<CheckRoundedIcon />}
                      onClick={() => dispatch(approveAnnouncement(a._id))}
                      sx={{ mr: 1 }}
                    >
                      Onayla
                    </Button>
                    <Button
                      size="small"
                      variant="outlined"
                      color="error"
                      startIcon={<CloseRoundedIcon />}
                      onClick={() => dispatch(deleteAnnouncement(a._id))}
                    >
                      Reddet
                    </Button>
                  </Box>
                </Stack>
              </Box>
            ))}
          </Stack>
        </Paper>
      )}

      {/* Yayınlanmış duyurular */}
      <Typography variant="h6" sx={{ mb: 2 }}>
        Yayınlanan Duyurular
      </Typography>

      {loading && list.length === 0 ? (
        <Stack gap={2}>
          {[1, 2].map((i) => (
            <Skeleton key={i} variant="rounded" height={100} sx={{ borderRadius: 3 }} />
          ))}
        </Stack>
      ) : list.length === 0 ? (
        <Paper
          elevation={0}
          sx={{ p: 6, borderRadius: 4, border: "1px dashed #E0D5B8", textAlign: "center" }}
        >
          <CampaignRoundedIcon sx={{ fontSize: 48, color: "#D4A72C", mb: 1 }} />
          <Typography variant="h6">Henüz duyuru yok</Typography>
          <Typography color="text.secondary">İlk duyuruyu siz paylaşın</Typography>
        </Paper>
      ) : (
        <Stack gap={2}>
          {list.map((a) => (
            <Paper
              key={a._id}
              elevation={0}
              sx={{ p: 3, borderRadius: 4, border: "1px solid #EFE7D3" }}
            >
              <Stack direction="row" alignItems="flex-start" gap={2}>
                <Avatar sx={{ bgcolor: a.author?.role === "admin" ? "#B8860B" : "#2C2A26" }}>
                  {(a.author?.name || "?").charAt(0).toUpperCase()}
                </Avatar>
                <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                  <Stack direction="row" alignItems="center" gap={1} flexWrap="wrap">
                    <Typography fontWeight={700}>{a.title}</Typography>
                    {a.author?.role === "admin" && (
                      <Chip
                        label="Yönetici"
                        size="small"
                        sx={{ background: "#F7ECC9", color: "#6B5308", fontWeight: 600 }}
                      />
                    )}
                  </Stack>
                  <Typography variant="body2" sx={{ my: 0.5, whiteSpace: "pre-wrap" }}>
                    {a.message}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {a.author?.name} • {formatDate(a.createdAt)}
                  </Typography>
                </Box>
                {isAdmin && (
                  <Button
                    size="small"
                    variant="outlined"
                    color="error"
                    startIcon={<CloseRoundedIcon />}
                    onClick={() => dispatch(deleteAnnouncement(a._id))}
                  >
                    Sil
                  </Button>
                )}
              </Stack>
            </Paper>
          ))}
        </Stack>
      )}
    </Box>
  );
}
