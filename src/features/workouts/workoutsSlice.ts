import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type Workout = {
  id: string;
  name: string;
  durationMin: number;
  completed: boolean;
  calories?: number;
  dateISO?: string;
};

type WorkoutsState = {
  list: Workout[];
};

const initialState: WorkoutsState = {
  list: [
    { id: '1', name: 'Quick Cardio', durationMin: 20, completed: false, calories: 180, dateISO: new Date().toISOString() },
    { id: '2', name: 'Full Body Strength', durationMin: 40, completed: false, calories: 320, dateISO: new Date().toISOString() }
  ],
};

const workoutsSlice = createSlice({
  name: 'workouts',
  initialState,
  reducers: {
    addWorkout(state, action: PayloadAction<Workout>) {
      state.list.unshift(action.payload);
    },
    toggleComplete(state, action: PayloadAction<{ id: string }>) {
      const w = state.list.find(x => x.id === action.payload.id);
      if (w) w.completed = !w.completed;
    },
    removeWorkout(state, action: PayloadAction<{ id: string }>) {
      state.list = state.list.filter(x => x.id !== action.payload.id);
    },
    clearAll(state) {
      state.list = [];
    }
  }
});

export const { addWorkout, toggleComplete, removeWorkout, clearAll } = workoutsSlice.actions;
export default workoutsSlice.reducer;
