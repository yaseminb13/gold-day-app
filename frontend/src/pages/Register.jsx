import { useState, useEffect } from "react";
import { Link as RouterLink } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  TextField,
  Button,
  Alert,
  Link,
  Typography,
  CircularProgress,
  MenuItem,
  Box,
  InputAdornment,
} from "@mui/material";
import PersonRoundedIcon from "@mui/icons-material/PersonRounded";
import EmailRoundedIcon from "@mui/icons-material/EmailRounded";
import LockRoundedIcon from "@mui/icons-material/LockRounded";
import AuthShell from "../components/AuthShell";
import { register, clearAuthMessages } from "../features/auth/authSlice";
import { MONTHS, DAYS_IN_MONTH } from "../constants";

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    goldMonth: "",
    goldDay: "",
  });
  const dispatch = useDispatch();
  const { loading, error, registerSuccess } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(clearAuthMessages());
  }, [dispatch]);

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const dayCount = form.goldMonth ? DAYS_IN_MONTH[form.goldMonth - 1] : 31;

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(register(form));
  };

  const formValid =
    form.name && form.email && form.password && form.goldMonth && form.goldDay;

  return (
    <AuthShell
      title="Aramıza Katılın ✨"
      subtitle="Bilgilerinizi ve altın gününüzü seçin — üyeliğiniz admin onayı sonrası aktifleşir"
    >
      <form onSubmit={handleSubmit}>
        {error && (
          <Alert severity="error" sx={{ mb: 2, borderRadius: 2 }}>
            {error}
          </Alert>
        )}
        {registerSuccess && (
          <Alert severity="success" sx={{ mb: 2, borderRadius: 2 }}>
            {registerSuccess}
          </Alert>
        )}

        <TextField
          fullWidth
          label="Ad Soyad"
          margin="normal"
          value={form.name}
          onChange={set("name")}
          slotProps={{
            input: {
              startAdornment: (
              <InputAdornment position="start">
                <PersonRoundedIcon fontSize="small" color="disabled" />
              </InputAdornment>
              ),
            },
          }}
        />

        <TextField
          fullWidth
          label="E-posta"
          type="email"
          margin="normal"
          value={form.email}
          onChange={set("email")}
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
          value={form.password}
          onChange={set("password")}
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

        <Box sx={{ display: "flex", gap: 2, mt: 1 }}>
          <TextField
            select
            fullWidth
            label="Altın Günü Ayı"
            margin="normal"
            value={form.goldMonth}
            onChange={(e) =>
              setForm({ ...form, goldMonth: e.target.value, goldDay: "" })
            }
            helperText="Her ay yalnızca bir üyeye aittir"
          >
            {MONTHS.map((m, i) => (
              <MenuItem key={m} value={i + 1}>
                {m}
              </MenuItem>
            ))}
          </TextField>

          <TextField
            select
            fullWidth
            label="Gün"
            margin="normal"
            value={form.goldDay}
            onChange={set("goldDay")}
            disabled={!form.goldMonth}
          >
            {Array.from({ length: dayCount }, (_, i) => (
              <MenuItem key={i + 1} value={i + 1}>
                {i + 1}
              </MenuItem>
            ))}
          </TextField>
        </Box>

        <Button
          fullWidth
          type="submit"
          variant="contained"
          size="large"
          disabled={loading || !formValid}
          sx={{
            mt: 3,
            background: "linear-gradient(135deg, #D4A72C, #B8860B)",
            boxShadow: "0 8px 20px rgba(184,134,11,0.35)",
          }}
        >
          {loading ? <CircularProgress size={24} color="inherit" /> : "Kayıt Ol"}
        </Button>

        <Typography variant="body2" align="center" sx={{ mt: 3 }} color="text.secondary">
          Zaten üye misiniz?{" "}
          <Link component={RouterLink} to="/" fontWeight={600}>
            Giriş Yapın
          </Link>
        </Typography>
      </form>
    </AuthShell>
  );
}
