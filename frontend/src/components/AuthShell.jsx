import { Box, Typography, Avatar, Paper } from "@mui/material";
import DiamondRoundedIcon from "@mui/icons-material/DiamondRounded";

// Login / Register için ortak split-screen kabuk
export default function AuthShell({ title, subtitle, children }) {
  return (
    <Box sx={{ display: "flex", minHeight: "100vh" }}>
      {/* Sol tanıtım paneli */}
      <Box
        sx={{
          flex: 1,
          display: { xs: "none", md: "flex" },
          flexDirection: "column",
          justifyContent: "center",
          px: 8,
          color: "#fff",
          background:
            "linear-gradient(150deg, #1F1D1A 0%, #4A3A10 45%, #B8860B 130%)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <Box
          sx={{
            position: "absolute",
            width: 420,
            height: 420,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(232,199,103,0.25), transparent 70%)",
            top: -120,
            right: -120,
          }}
        />
        <Avatar
          sx={{
            background: "linear-gradient(135deg, #E8C767, #B8860B)",
            width: 64,
            height: 64,
            mb: 3,
            boxShadow: "0 12px 30px rgba(0,0,0,0.35)",
          }}
        >
          <DiamondRoundedIcon fontSize="large" />
        </Avatar>
        <Typography variant="h3" sx={{ fontWeight: 800, mb: 2, color: "#F5E9C9" }}>
          Altın Günü
        </Typography>
        <Typography variant="h6" sx={{ color: "rgba(245,233,201,0.75)", fontWeight: 400, maxWidth: 420 }}>
          Her ay bir üyemizin günü. Takvimden gününüzü takip edin, altın gününüzü
          kaçırmayın. ✨
        </Typography>
      </Box>

      {/* Sağ form paneli */}
      <Box
        sx={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          bgcolor: "background.default",
          p: 3,
        }}
      >
        <Paper
          elevation={0}
          sx={{
            width: "100%",
            maxWidth: 440,
            p: { xs: 3, sm: 5 },
            borderRadius: 4,
            border: "1px solid #EFE7D3",
            boxShadow: "0 20px 60px rgba(184,134,11,0.10)",
          }}
        >
          <Typography variant="h4" sx={{ mb: 0.5 }}>
            {title}
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            {subtitle}
          </Typography>
          {children}
        </Paper>
      </Box>
    </Box>
  );
}
