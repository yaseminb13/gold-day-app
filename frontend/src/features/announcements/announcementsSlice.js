import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../api/axios";

export const fetchAnnouncements = createAsyncThunk(
  "announcements/fetchAnnouncements",
  async (_, { rejectWithValue }) => {
    try {
      const res = await api.get("/announcements");
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Duyurular yüklenemedi");
    }
  }
);

export const fetchPendingAnnouncements = createAsyncThunk(
  "announcements/fetchPendingAnnouncements",
  async (_, { rejectWithValue }) => {
    try {
      const res = await api.get("/announcements/pending");
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Bekleyen duyurular yüklenemedi");
    }
  }
);

export const createAnnouncement = createAsyncThunk(
  "announcements/createAnnouncement",
  async (payload, { rejectWithValue }) => {
    try {
      const res = await api.post("/announcements", payload);
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Duyuru oluşturulamadı");
    }
  }
);

export const approveAnnouncement = createAsyncThunk(
  "announcements/approveAnnouncement",
  async (id, { rejectWithValue }) => {
    try {
      const res = await api.put(`/announcements/${id}/approve`);
      return { id, ...res.data };
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Duyuru onaylanamadı");
    }
  }
);

export const deleteAnnouncement = createAsyncThunk(
  "announcements/deleteAnnouncement",
  async (id, { rejectWithValue }) => {
    try {
      const res = await api.delete(`/announcements/${id}`);
      return { id, message: res.data.message };
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Duyuru silinemedi");
    }
  }
);

const announcementsSlice = createSlice({
  name: "announcements",
  initialState: {
    list: [],
    pending: [],
    loading: false,
    error: null,
    actionMessage: null,
  },
  reducers: {
    clearAnnouncementMessages: (state) => {
      state.error = null;
      state.actionMessage = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAnnouncements.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchAnnouncements.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
      })
      .addCase(fetchAnnouncements.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(fetchPendingAnnouncements.fulfilled, (state, action) => {
        state.pending = action.payload;
      })
      .addCase(createAnnouncement.fulfilled, (state, action) => {
        state.actionMessage = action.payload.message;
        if (action.payload.announcement?.approved) {
          state.list = [action.payload.announcement, ...state.list];
        }
      })
      .addCase(createAnnouncement.rejected, (state, action) => {
        state.error = action.payload;
      })
      .addCase(approveAnnouncement.fulfilled, (state, action) => {
        state.pending = state.pending.filter((a) => a._id !== action.payload.id);
        state.list = [action.payload.announcement, ...state.list];
        state.actionMessage = action.payload.message;
      })
      .addCase(approveAnnouncement.rejected, (state, action) => {
        state.error = action.payload;
      })
      .addCase(deleteAnnouncement.fulfilled, (state, action) => {
        state.pending = state.pending.filter((a) => a._id !== action.payload.id);
        state.list = state.list.filter((a) => a._id !== action.payload.id);
        state.actionMessage = action.payload.message;
      })
      .addCase(deleteAnnouncement.rejected, (state, action) => {
        state.error = action.payload;
      });
  },
});

export const { clearAnnouncementMessages } = announcementsSlice.actions;
export default announcementsSlice.reducer;
