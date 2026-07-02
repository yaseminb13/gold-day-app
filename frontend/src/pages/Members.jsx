import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  Box,
  Typography,
  Paper,
  Chip,
  Avatar,
  Alert,
  Button,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Stack,
} from "@mui/material";
import CheckRoundedIcon from "@mui/icons-material/CheckRounded";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import HourglassTopRoundedIcon from "@mui/icons-material/HourglassTopRounded";
import {
  fetchMembers,
  fetchPendingMembers,
  approveMember,
  rejectMember,
  clearMemberMessages,
} from "../features/members/membersSlice";
import { fetchNotifications } from "../features/notifications/notificationsSlice";
import { MONTHS } from "../constants";

export default function Members() {
  const dispatch = useDispatch();
  const { list, pending, error, actionMessage } = useSelector((state) => state.members);

  useEffect(() => {
    dispatch(fetchMembers());
    dispatch(fetchPendingMembers());
    return () => dispatch(clearMemberMessages());
  }, [dispatch]);

  const handleApprove = async (id) => {
    await dispatch(approveMember(id));
    dispatch(fetchMembers());
    dispatch(fetchNotifications());
  };

  const handleReject = (id) => {
    dispatch(rejectMember(id));
  };

  return (
    <Box>
      <Typography variant="h4" sx={{ mb: 0.5 }}>
        Üyeler
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 4 }}>
        Üyelik başvurularını onaylayın, mevcut üyeleri görüntüleyin
      </Typography>

      {error && (
        <Alert severity="error" sx={{ mb: 2, borderRadius: 2 }} onClose={() => dispatch(clearMemberMessages())}>
          {error}
        </Alert>
      )}
      {actionMessage && (
        <Alert severity="success" sx={{ mb: 2, borderRadius: 2 }} onClose={() => dispatch(clearMemberMessages())}>
          {actionMessage}
        </Alert>
      )}

      {/* Onay bekleyenler */}
      <Paper
        elevation={0}
        sx={{ p: 3, borderRadius: 4, border: "1px solid #EFE7D3", mb: 4 }}
      >
        <Stack direction="row" alignItems="center" gap={1} sx={{ mb: 2 }}>
          <HourglassTopRoundedIcon sx={{ color: "#B8860B" }} />
          <Typography variant="h6">Onay Bekleyenler</Typography>
          <Chip label={pending.length} size="small" color="warning" />
        </Stack>

        {pending.length === 0 ? (
          <Typography color="text.secondary">Bekleyen başvuru yok 🎉</Typography>
        ) : (
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell>Üye</TableCell>
                <TableCell>E-posta</TableCell>
                <TableCell>Altın Günü</TableCell>
                <TableCell align="right">İşlem</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {pending.map((m) => (
                <TableRow key={m._id} hover>
                  <TableCell>
                    <Stack direction="row" alignItems="center" gap={1.5}>
                      <Avatar sx={{ bgcolor: "#B8860B", width: 32, height: 32, fontSize: 14 }}>
                        {m.name.charAt(0).toUpperCase()}
                      </Avatar>
                      <Typography fontWeight={600}>{m.name}</Typography>
                    </Stack>
                  </TableCell>
                  <TableCell>{m.email}</TableCell>
                  <TableCell>
                    <Chip
                      size="small"
                      label={`${m.goldDay} ${MONTHS[m.goldMonth - 1]}`}
                      sx={{ background: "#F7ECC9", color: "#6B5308", fontWeight: 600 }}
                    />
                  </TableCell>
                  <TableCell align="right">
                    <Button
                      size="small"
                      variant="contained"
                      color="success"
                      startIcon={<CheckRoundedIcon />}
                      onClick={() => handleApprove(m._id)}
                      sx={{ mr: 1 }}
                    >
                      Onayla
                    </Button>
                    <Button
                      size="small"
                      variant="outlined"
                      color="error"
                      startIcon={<CloseRoundedIcon />}
                      onClick={() => handleReject(m._id)}
                    >
                      Reddet
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </Paper>

      {/* Onaylı üyeler */}
      <Paper elevation={0} sx={{ p: 3, borderRadius: 4, border: "1px solid #EFE7D3" }}>
        <Typography variant="h6" sx={{ mb: 2 }}>
          Onaylı Üyeler ({list.length})
        </Typography>

        {list.length === 0 ? (
          <Typography color="text.secondary">Henüz onaylı üye yok</Typography>
        ) : (
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell>Üye</TableCell>
                <TableCell>E-posta</TableCell>
                <TableCell>Altın Günü</TableCell>
                <TableCell align="right">İşlem</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {list.map((m) => (
                <TableRow key={m._id} hover>
                  <TableCell>
                    <Stack direction="row" alignItems="center" gap={1.5}>
                      <Avatar sx={{ bgcolor: "#2C2A26", width: 32, height: 32, fontSize: 14 }}>
                        {m.name.charAt(0).toUpperCase()}
                      </Avatar>
                      <Typography fontWeight={600}>{m.name}</Typography>
                    </Stack>
                  </TableCell>
                  <TableCell>{m.email}</TableCell>
                  <TableCell>
                    <Chip
                      size="small"
                      label={`${m.goldDay} ${MONTHS[m.goldMonth - 1]}`}
                      sx={{ background: "#F7ECC9", color: "#6B5308", fontWeight: 600 }}
                    />
                  </TableCell>
                  <TableCell align="right">
                    <Button
                      size="small"
                      variant="outlined"
                      color="error"
                      startIcon={<CloseRoundedIcon />}
                      onClick={() => handleReject(m._id)}
                    >
                      Sil
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </Paper>
    </Box>
  );
}
