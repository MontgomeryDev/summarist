
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  user: null,
  loading: true,

  modalOpen: false,
  modalMode: "login",

  subscription: "basic",
  subscriptionLoading: true,

  subscriptionStatus: null,
  hasPreviousSubscription: false,
  hasBillingAccount: false,
  subscriptionError: false,
};

const authSlice = createSlice({
  name: "auth",

  initialState,

  reducers: {
    setUser: (state, action) => {
      const previousUid = state.user?.uid;
      const nextUid = action.payload?.uid;

      if (previousUid !== nextUid) {
        state.subscription = "basic";
        state.subscriptionLoading = !!action.payload;

        state.subscriptionStatus = null;
        state.hasPreviousSubscription = false;
        state.hasBillingAccount = false;
        state.subscriptionError = false;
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

    setSubscriptionLoading: (state, action) => {
      state.subscriptionLoading = action.payload;
    },

    setSubscriptionDetails: (state, action) => {
      state.subscription = action.payload.plan;

      state.subscriptionStatus =
        action.payload.status;

      state.hasPreviousSubscription =
        action.payload.hasPreviousSubscription;

      state.hasBillingAccount =
        action.payload.hasBillingAccount;

      state.subscriptionError = false;
    },

    setSubscriptionError: (state, action) => {
      state.subscriptionError = action.payload;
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
  setSubscriptionLoading,
  setSubscriptionDetails,
  setSubscriptionError,
} = authSlice.actions;

export default authSlice.reducer;
