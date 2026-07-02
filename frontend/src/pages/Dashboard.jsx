import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import Calendar from "react-calendar";
import {
  Box,
  Typography,
  Paper,
  Chip,
  Avatar,
  Skeleton,
  Alert,
  Tooltip,
} from "@mui/material";
import StarRoundedIcon from "@mui/icons-material/StarRounded";
import { fetchMembers } from "../features/members/membersSlice";
import { MONTHS } from "../constants";
import "react-calendar/dist/Calendar.css";

const YEAR = new Date().getFullYear();

export default function Dashboard() {
  const dispatch = useDispatch();
  const { list: members, loading, error } = useSelector((state) => state.members);

  useEffect(() => {
    dispatch(fetchMembers());
  }, [dispatch]);

  // Ay numarası -> üye eşlemesi (her ay tek üye)
  const memberByMonth = {};
  members.forEach((m) => {
    memberByMonth[m.goldMonth] = m;
  });

  return (
    <Box>
      <Typography variant="h4" sx={{ mb: 0.5 }}>
        Altın Günü Takvimi
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 4 }}>
        {YEAR} yılı — her ay bir üyemizin günü ⭐
      </Typography>

      {error && (
        <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>
          {error}
        </Alert>
      )}

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, 1fr)",
            lg: "repeat(3, 1fr)",
            xl: "repeat(4, 1fr)",
          },
          gap: 3,
        }}
      >
        {MONTHS.map((monthName, i) => {
          const month = i + 1;
          const member = memberByMonth[month];

          return (
            <Paper
              key={month}
              elevation={0}
              sx={{
                p: 2.5,
                borderRadius: 4,
                border: "1px solid",
                borderColor: member ? "#E8C767" : "#EFE7D3",
                boxShadow: member
                  ? "0 12px 30px rgba(184,134,11,0.14)"
                  : "0 4px 14px rgba(0,0,0,0.04)",
              }}
            >
              {/* Ay başlığı + üye */}
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  mb: 1.5,
                  minHeight: 40,
                }}
              >
                <Typography variant="h6">{monthName}</Typography>
                {loading ? (
                  <Skeleton variant="rounded" width={110} height={28} />
                ) : member ? (
                  <Tooltip title={`${member.goldDay} ${monthName} — ${member.name}`}>
                    <Chip
                      avatar={
                        <Avatar sx={{ bgcolor: "#B8860B !important", color: "#fff !important" }}>
                          {member.name.charAt(0).toUpperCase()}
                        </Avatar>
                      }
                      label={member.name}
                      size="small"
                      sx={{
                        background: "linear-gradient(135deg, #F7ECC9, #EFD98F)",
                        fontWeight: 600,
                        color: "#6B5308",
                      }}
                    />
                  </Tooltip>
                ) : (
                  <Chip
                    label="Boş"
                    size="small"
                    variant="outlined"
                    sx={{ color: "text.secondary" }}
                  />
                )}
              </Box>

              <Calendar
                activeStartDate={new Date(YEAR, i, 1)}
                showNavigation={false}
                showNeighboringMonth={false}
                calendarType="iso8601"
                locale="tr-TR"
                tileClassName={({ date, view }) =>
                  view === "month" &&
                  member &&
                  date.getDate() === member.goldDay &&
                  date.getMonth() === i
                    ? "gold-day"
                    : null
                }
                tileContent={({ date, view }) =>
                  view === "month" &&
                  member &&
                  date.getDate() === member.goldDay &&
                  date.getMonth() === i ? (
                    <StarRoundedIcon className="gold-day-star" />
                  ) : null
                }
              />

              {member && (
                <Typography
                  variant="caption"
                  sx={{ display: "block", mt: 1.5, color: "#8B6508", fontWeight: 600 }}
                >
                  ⭐ {member.goldDay} {monthName} — {member.name}
                </Typography>
              )}
            </Paper>
          );
        })}
      </Box>
    </Box>
  );
}
