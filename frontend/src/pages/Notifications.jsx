import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Typography,
  Paper,
  Chip,
  Avatar,
  Button,
  Stack,
  Skeleton,
} from "@mui/material";
import NotificationsActiveRoundedIcon from "@mui/icons-material/NotificationsActiveRounded";
import DoneAllRoundedIcon from "@mui/icons-material/DoneAllRounded";
import PersonAddRoundedIcon from "@mui/icons-material/PersonAddRounded";
import CampaignRoundedIcon from "@mui/icons-material/CampaignRounded";
import {
  fetchNotifications,
  markNotificationRead,
  markAllNotificationsRead,
} from "../features/notifications/notificationsSlice";

const timeAgo = (dateStr) => {
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "az önce";
  if (mins < 60) return `${mins} dk önce`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours} saat önce`;
  return `${Math.floor(hours / 24)} gün önce`;
};

export default function Notifications() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { list, loading } = useSelector((state) => state.notifications);
  const unreadCount = list.filter((n) => !n.read).length;

  useEffect(() => {
    dispatch(fetchNotifications());
  }, [dispatch]);

  return (
    <Box>
      <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 4 }}>
        <Box>
          <Typography variant="h4" sx={{ mb: 0.5 }}>
            Bildirimler
          </Typography>
          <Typography color="text.secondary">
            {unreadCount > 0
              ? `${unreadCount} okunmamış bildiriminiz var`
              : "Tüm bildirimler okundu"}
          </Typography>
        </Box>
        {unreadCount > 0 && (
          <Button
            variant="outlined"
            startIcon={<DoneAllRoundedIcon />}
            onClick={() => dispatch(markAllNotificationsRead())}
          >
            Tümünü Okundu İşaretle
          </Button>
        )}
      </Stack>

      {loading && list.length === 0 ? (
        <Stack gap={2}>
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} variant="rounded" height={84} sx={{ borderRadius: 3 }} />
          ))}
        </Stack>
      ) : list.length === 0 ? (
        <Paper
          elevation={0}
          sx={{
            p: 6,
            borderRadius: 4,
            border: "1px dashed #E0D5B8",
            textAlign: "center",
          }}
        >
          <NotificationsActiveRoundedIcon sx={{ fontSize: 48, color: "#D4A72C", mb: 1 }} />
          <Typography variant="h6">Henüz bildirim yok</Typography>
          <Typography color="text.secondary">
            Yeni üye başvuruları burada görünecek
          </Typography>
        </Paper>
      ) : (
        <Stack gap={1.5}>
          {list.map((n) => (
            <Paper
              key={n._id}
              elevation={0}
              onClick={() => {
                if (!n.read) dispatch(markNotificationRead(n._id));
              }}
              sx={{
                p: 2.5,
                borderRadius: 3,
                display: "flex",
                alignItems: "center",
                gap: 2,
                cursor: n.read ? "default" : "pointer",
                border: "1px solid",
                borderColor: n.read ? "#EFE7D3" : "#E8C767",
                background: n.read ? "#fff" : "linear-gradient(135deg, #FFFDF5, #FBF3DC)",
                boxShadow: n.read ? "none" : "0 8px 24px rgba(184,134,11,0.12)",
                transition: "all .2s",
              }}
            >
              <Avatar
                sx={{
                  bgcolor: n.read ? "#EFE7D3" : "#B8860B",
                  color: n.read ? "#8B8270" : "#fff",
                }}
              >
                {n.type === "announcement_approval" ? (
                  <CampaignRoundedIcon fontSize="small" />
                ) : (
                  <PersonAddRoundedIcon fontSize="small" />
                )}
              </Avatar>

              <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                <Typography sx={{ fontWeight: n.read ? 400 : 600 }}>{n.message}</Typography>
                <Typography variant="caption" color="text.secondary">
                  {timeAgo(n.createdAt)}
                </Typography>
              </Box>

              {!n.read && <Chip label="Yeni" size="small" color="warning" />}

              {(n.type === "announcement_approval" || (n.user && !n.user.approved)) && (
                <Button
                  size="small"
                  variant="contained"
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate(n.type === "announcement_approval" ? "/announcements" : "/members");
                  }}
                  sx={{ background: "linear-gradient(135deg, #D4A72C, #B8860B)" }}
                >
                  İncele
                </Button>
              )}
            </Paper>
          ))}
        </Stack>
      )}
    </Box>
  );
}
