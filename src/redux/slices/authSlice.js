import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  user: null,
  loading: true,
  modalOpen: false,
  modalMode: "login",
  subscription: "basic",
};

const authSlice = createSlice({
  name: "auth",
  initialState,

  reducers: {
    setUser: (state, action) => {
    if (state.user?.uid !== action.payload?.uid) {
      state.subscription = "basic";
    }

    state.user = action.payload;
    },

    setLoading: (state, action) => {
      state.loading = action.payload;
    },

    openModal: (state, action) => {
      state.modalOpen = true;
      state.modalMode = action.payload || "login";
    },

    closeModal: (state) => {
      state.modalOpen = false;
    },

    setModalMode: (state, action) => {
      state.modalMode = action.payload;
    },
    setSubscription: (state, action) => {
      state.subscription = action.payload;
    },
  },
});

export const {
  setUser,
  setLoading,
  openModal,
  closeModal,
  setModalMode,
  setSubscription,
} = authSlice.actions;

export default authSlice.reducer;