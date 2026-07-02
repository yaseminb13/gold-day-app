import { useState, useEffect } from "react";
import { useNavigate, Link as RouterLink } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  TextField,
  Button,
  Alert,
  Link,
  Typography,
  CircularProgress,
  InputAdornment,
} from "@mui/material";
import EmailRoundedIcon from "@mui/icons-material/EmailRounded";
import LockRoundedIcon from "@mui/icons-material/LockRounded";
import AuthShell from "../components/AuthShell";
import { login, clearAuthMessages } from "../features/auth/authSlice";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error, token } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(clearAuthMessages());
  }, [dispatch]);

  useEffect(() => {
    if (token) navigate("/dashboard");
  }, [token, navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(login({ email, password }));
  };

  return (
    <AuthShell title="Hoş Geldiniz 👋" subtitle="Hesabınıza giriş yaparak takvime ulaşın">
      <form onSubmit={handleSubmit}>
        {error && (
          <Alert severity="error" sx={{ mb: 2, borderRadius: 2 }}>
            {error}
          </Alert>
        )}

        <TextField
          fullWidth
          label="E-posta"
          type="email"
          margin="normal"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          slotProps={{
            input: {
              startAdornment: (
              <InputAdornment position="start">
                <EmailRoundedIcon fontSize="small" color="disabled" />
              </InputAdornment>
              ),
            },
          }}
        />

        <TextField
          fullWidth
          label="Şifre"
          type="password"
          margin="normal"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          slotProps={{
            input: {
              startAdornment: (
              <InputAdornment position="start">
                <LockRoundedIcon fontSize="small" color="disabled" />
              </InputAdornment>
              ),
            },
          }}
        />

        <Button
          fullWidth
          type="submit"
          variant="contained"
          size="large"
          disabled={loading || !email || !password}
          sx={{
            mt: 3,
            background: "linear-gradient(135deg, #D4A72C, #B8860B)",
            boxShadow: "0 8px 20px rgba(184,134,11,0.35)",
          }}
        >
          {loading ? <CircularProgress size={24} color="inherit" /> : "Giriş Yap"}
        </Button>

        <Typography variant="body2" align="center" sx={{ mt: 3 }} color="text.secondary">
          Hesabınız yok mu?{" "}
          <Link component={RouterLink} to="/register" fontWeight={600}>
            Kayıt Olun
          </Link>
        </Typography>
      </form>
    </AuthShell>
  );
}
