import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../api/axios";

export const fetchMembers = createAsyncThunk(
  "members/fetchMembers",
  async (_, { rejectWithValue }) => {
    try {
      const res = await api.get("/members");
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Üyeler yüklenemedi");
    }
  }
);

export const fetchPendingMembers = createAsyncThunk(
  "members/fetchPendingMembers",
  async (_, { rejectWithValue }) => {
    try {
      const res = await api.get("/members/pending");
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Bekleyen üyeler yüklenemedi");
    }
  }
);

export const approveMember = createAsyncThunk(
  "members/approveMember",
  async (id, { rejectWithValue }) => {
    try {
      const res = await api.put(`/members/${id}/approve`);
      return { id, message: res.data.message };
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Üye onaylanamadı");
    }
  }
);

export const rejectMember = createAsyncThunk(
  "members/rejectMember",
  async (id, { rejectWithValue }) => {
    try {
      const res = await api.delete(`/members/${id}`);
      return { id, message: res.data.message };
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Üye silinemedi");
    }
  }
);

const membersSlice = createSlice({
  name: "members",
  initialState: {
    list: [],
    pending: [],
    loading: false,
    error: null,
    actionMessage: null,
  },
  reducers: {
    clearMemberMessages: (state) => {
      state.error = null;
      state.actionMessage = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchMembers.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchMembers.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
      })
      .addCase(fetchMembers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(fetchPendingMembers.fulfilled, (state, action) => {
        state.pending = action.payload;
      })
      .addCase(approveMember.fulfilled, (state, action) => {
        state.pending = state.pending.filter((m) => m._id !== action.payload.id);
        state.actionMessage = action.payload.message;
      })
      .addCase(approveMember.rejected, (state, action) => {
        state.error = action.payload;
      })
      .addCase(rejectMember.fulfilled, (state, action) => {
        state.pending = state.pending.filter((m) => m._id !== action.payload.id);
        state.list = state.list.filter((m) => m._id !== action.payload.id);
        state.actionMessage = action.payload.message;
      })
      .addCase(rejectMember.rejected, (state, action) => {
        state.error = action.payload;
      });
  },
});

export const { clearMemberMessages } = membersSlice.actions;
export default membersSlice.reducer;
