import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/auth/authSlice";
import membersReducer from "../features/members/membersSlice";
import notificationsReducer from "../features/notifications/notificationsSlice";
import announcementsReducer from "../features/announcements/announcementsSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    members: membersReducer,
    notifications: notificationsReducer,
    announcements: announcementsReducer,
  },
});
