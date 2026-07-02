import { useEffect } from "react";
import { Outlet, useNavigate, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  Box,
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  Avatar,
  Badge,
  Divider,
  Tooltip,
  IconButton,
} from "@mui/material";
import CalendarMonthRoundedIcon from "@mui/icons-material/CalendarMonthRounded";
import GroupsRoundedIcon from "@mui/icons-material/GroupsRounded";
import NotificationsRoundedIcon from "@mui/icons-material/NotificationsRounded";
import CampaignRoundedIcon from "@mui/icons-material/CampaignRounded";
import LogoutRoundedIcon from "@mui/icons-material/LogoutRounded";
import DiamondRoundedIcon from "@mui/icons-material/DiamondRounded";
import { logout } from "../features/auth/authSlice";
import { fetchNotifications } from "../features/notifications/notificationsSlice";

const DRAWER_WIDTH = 264;

export default function Layout() {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const notifications = useSelector((state) => state.notifications.list);
  const isAdmin = user?.role === "admin";
  const unreadCount = notifications.filter((n) => !n.read).length;

  // Admin için bildirimleri periyodik olarak çek
  useEffect(() => {
    if (!isAdmin) return;
    dispatch(fetchNotifications());
    const interval = setInterval(() => dispatch(fetchNotifications()), 30000);
    return () => clearInterval(interval);
  }, [isAdmin, dispatch]);

  const menuItems = [
    { label: "Takvim", icon: <CalendarMonthRoundedIcon />, path: "/dashboard" },
    { label: "Duyurular", icon: <CampaignRoundedIcon />, path: "/announcements" },
    ...(isAdmin
      ? [
          { label: "Üyeler", icon: <GroupsRoundedIcon />, path: "/members" },
          {
            label: "Bildirimler",
            icon: (
              <Badge badgeContent={unreadCount} color="error">
                <NotificationsRoundedIcon />
              </Badge>
            ),
            path: "/notifications",
          },
        ]
      : []),
  ];

  const handleLogout = () => {
    dispatch(logout());
    navigate("/");
  };

  return (
    <Box sx={{ display: "flex", minHeight: "100vh", bgcolor: "background.default" }}>
      <Drawer
        variant="permanent"
        sx={{
          width: DRAWER_WIDTH,
          flexShrink: 0,
          "& .MuiDrawer-paper": {
            width: DRAWER_WIDTH,
            boxSizing: "border-box",
            border: "none",
            background: "linear-gradient(180deg, #1F1D1A 0%, #2C2A26 55%, #3A3630 100%)",
            color: "#EDE6D6",
          },
        }}
      >
        {/* Logo */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, px: 3, py: 3 }}>
          <Avatar
            sx={{
              background: "linear-gradient(135deg, #D4A72C, #B8860B)",
              width: 42,
              height: 42,
            }}
          >
            <DiamondRoundedIcon fontSize="small" />
          </Avatar>
          <Box>
            <Typography variant="h6" sx={{ color: "#F5E9C9", lineHeight: 1.2 }}>
              Altın Günü
            </Typography>
            <Typography variant="caption" sx={{ color: "#9C9482" }}>
              Gün Takip Uygulaması
            </Typography>
          </Box>
        </Box>

        <Divider sx={{ borderColor: "rgba(245,233,201,0.12)", mx: 2 }} />

        {/* Menü */}
        <List sx={{ px: 2, py: 2, flexGrow: 1 }}>
          {menuItems.map((item) => {
            const active = location.pathname === item.path;
            return (
              <ListItemButton
                key={item.path}
                onClick={() => navigate(item.path)}
                sx={{
                  borderRadius: 2.5,
                  mb: 0.5,
                  px: 2,
                  color: active ? "#1F1D1A" : "#CFC7B4",
                  background: active
                    ? "linear-gradient(135deg, #E8C767, #C99A1E)"
                    : "transparent",
                  boxShadow: active ? "0 6px 16px rgba(201,154,30,0.35)" : "none",
                  "&:hover": {
                    background: active
                      ? "linear-gradient(135deg, #E8C767, #C99A1E)"
                      : "rgba(245,233,201,0.08)",
                  },
                }}
              >
                <ListItemIcon sx={{ color: "inherit", minWidth: 40 }}>
                  {item.icon}
                </ListItemIcon>
                <ListItemText
                  primary={item.label}
                  primaryTypographyProps={{ fontWeight: active ? 700 : 500 }}
                />
              </ListItemButton>
            );
          })}
        </List>

        {/* Kullanıcı kartı */}
        <Box
          sx={{
            m: 2,
            p: 2,
            borderRadius: 3,
            background: "rgba(245,233,201,0.07)",
            display: "flex",
            alignItems: "center",
            gap: 1.5,
          }}
        >
          <Avatar sx={{ bgcolor: "#B8860B", width: 38, height: 38, fontWeight: 700 }}>
            {(user?.name || "?").charAt(0).toUpperCase()}
          </Avatar>
          <Box sx={{ flexGrow: 1, minWidth: 0 }}>
            <Typography variant="body2" noWrap sx={{ fontWeight: 600, color: "#F5E9C9" }}>
              {user?.name}
            </Typography>
            <Typography variant="caption" sx={{ color: "#9C9482" }}>
              {isAdmin ? "Yönetici" : "Üye"}
            </Typography>
          </Box>
          <Tooltip title="Çıkış Yap">
            <IconButton size="small" onClick={handleLogout} sx={{ color: "#CFC7B4" }}>
              <LogoutRoundedIcon fontSize="small" />
            </IconButton>
          </Tooltip>
        </Box>
      </Drawer>

      {/* İçerik */}
      <Box component="main" sx={{ flexGrow: 1, p: { xs: 2, md: 4 }, minWidth: 0 }}>
        <Outlet />
      </Box>
    </Box>
  );
}
