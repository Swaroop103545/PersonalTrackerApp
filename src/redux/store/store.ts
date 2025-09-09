import { configureStore, combineReducers } from "@reduxjs/toolkit";
import { persistStore, persistReducer } from "redux-persist";
import AsyncStorage from "@react-native-async-storage/async-storage";

import userReducer from "../slices/userSlice";
import goalReducer from "../slices/goalSlice";
import workoutsReducer from "../slices/workoutsSlice";

const persistConfig = {
  key: "root",
  version: 1, // bump if state shape changes
  storage: AsyncStorage,
  whitelist: ["user", "goal"], // only persist user slice
};

const rootReducer = combineReducers({
  user: userReducer,
  goal: goalReducer,
  workouts: workoutsReducer,
});

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

export const persistor = persistStore(store);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
