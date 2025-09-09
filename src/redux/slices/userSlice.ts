import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface UserState {
  name: string;
  age: string;
  phone: string;
  height?: string;
  weight?: string;
  isOnboarded: boolean;
  streak: number;
  lastActiveDate: string | null;
}

const initialState: UserState = {
  name: "",
  age: "",
  phone: "",
  height: "",
  weight: "",
  isOnboarded: false,
  streak: 0,
  lastActiveDate: null,
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<UserState>) => {
      return { ...action.payload, isOnboarded: true };
    },
    resetUser: () => initialState,

    updateStreak: (state) => {
      const today = new Date();
      const todayStr = today.toDateString();

      if (!state.lastActiveDate) {
        // First time
        state.streak = 1;
      } else {
        const lastActive = new Date(state.lastActiveDate);
        const lastStr = lastActive.toDateString();

        if (lastStr === todayStr) {
          // Already counted today → do nothing
          return;
        }

        // Calculate difference in days
        const diff =
          Math.floor(
            (today.setHours(0, 0, 0, 0) -
              lastActive.setHours(0, 0, 0, 0)) /
              (1000 * 60 * 60 * 24)
          );

        if (diff === 1) {
          // Consecutive
          state.streak += 1;
        } else {
          // Missed day → reset streak
          state.streak = 1;
        }
      }

      state.lastActiveDate = today.toISOString();
    },

    resetStreak: (state) => {
      state.streak = 0;
      state.lastActiveDate = null;
    },
  },
});

export const { setUser, resetUser, updateStreak, resetStreak } = userSlice.actions;
export default userSlice.reducer;
