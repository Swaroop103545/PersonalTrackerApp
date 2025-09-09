// import { createSlice, PayloadAction } from "@reduxjs/toolkit";

// export type Goal = {
//   id: string;
//   goalName: string;
//   goalDesc: string;
//   metric: string;
//   targetValue: number | string;
//   deadline: string; // ISO date string
//   saveAsTemplate: boolean;
// };

// type GoalState = {
//   goals: Goal[];
//   templates: Goal[];
// };

// const initialState: GoalState = {
//   goals: [],
//   templates: [],
// };

// const goalSlice = createSlice({
//   name: "goal",
//   initialState,
//   reducers: {
//     addGoal: (state, action: PayloadAction<Goal>) => {
//       state.goals.push(action.payload);
//       if (action.payload.saveAsTemplate) {
//         state.templates.push(action.payload);
//       }
//     },
//     updateGoal: (state, action: PayloadAction<{ id: string; data: Partial<Goal> }>) => {
//       const index = state.goals.findIndex((g) => g.id === action.payload.id);
//       if (index !== -1) {
//         state.goals[index] = { ...state.goals[index], ...action.payload.data };
//       }
//     },
//     removeGoal: (state, action: PayloadAction<string>) => {
//       state.goals = state.goals.filter((g) => g.id !== action.payload);
//     },
//     clearGoals: (state) => {
//       state.goals = [];
//     },
//   },
// });

// export const { addGoal, updateGoal, removeGoal, clearGoals } = goalSlice.actions;
// export default goalSlice.reducer;


import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type Goal = {
  id: string;
  goalName: string;
  goalDesc: string;
  metric: string;
  targetValue: number | string;
  currentValue?: number; // progress
  deadline: string; // ISO date string
  saveAsTemplate: boolean;
};

type GoalState = {
  goals: Goal[];
  templates: Goal[];
};

const initialState: GoalState = {
  goals: [],
  templates: [],
};

const goalSlice = createSlice({
  name: "goal",
  initialState,
  reducers: {
    addGoal: (state, action: PayloadAction<Goal>) => {
      state.goals.push(action.payload);
      if (action.payload.saveAsTemplate) state.templates.push(action.payload);
    },
    updateGoal: (state, action: PayloadAction<{ id: string; data: Partial<Goal> }>) => {
      const index = state.goals.findIndex((g) => g.id === action.payload.id);
      if (index !== -1) {
        state.goals[index] = { ...state.goals[index], ...action.payload.data };
      }
    },
    removeGoal: (state, action: PayloadAction<string>) => {
      state.goals = state.goals.filter((g) => g.id !== action.payload);
    },
    clearGoals: (state) => {
      state.goals = [];
    },
    incrementGoalProgress: (state, action: PayloadAction<{ id: string; value: number }>) => {
      const goal = state.goals.find((g) => g.id === action.payload.id);
      if (goal && typeof goal.targetValue === "number") {
        goal.currentValue = Math.min((goal.currentValue ?? 0) + action.payload.value, goal.targetValue);
      }
    },
  },
});

export const { addGoal, updateGoal, removeGoal, clearGoals, incrementGoalProgress } = goalSlice.actions;
export default goalSlice.reducer;
