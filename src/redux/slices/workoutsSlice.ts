import { createSlice } from "@reduxjs/toolkit";

export type Workout = {
  id: string;
  title: string;
  duration: number;
  level: string;
  calories: number;
  image: any; // require for local asset
  exercises: {
    id: string;
    name: string;
    sets: number;
    reps: number;
    duration: string;
    calories: number;
    level: string;
  }[];
};

type WorkoutsState = {
  list: Workout[];
};

const initialState: WorkoutsState = {
  list: [
    {
      id: "1",
      title: "Hula Hoop",
      duration: 45,
      level: "Intermediate",
      calories: 350,
      image: require("../../assets/workout.jpeg"),
      exercises: [
        { id: "ex1", name: "Squats", sets: 3, reps: 10, duration: "45 sec", calories: 8, level: "Intermediate" },
      ],
    },
    {
      id: "2",
      title: "Full Body Strength",
      duration: 30,
      level: "Advanced",
      calories: 400,
      image: require("../../assets/workout.jpeg"),
      exercises: [
        { id: "ex2", name: "Push Ups", sets: 3, reps: 15, duration: "30 sec", calories: 6, level: "Intermediate" },
      ],
    },
  ],
};

const workoutsSlice = createSlice({
  name: "workouts",
  initialState,
  reducers: {},
});

export default workoutsSlice.reducer;
