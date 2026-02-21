import { configureStore } from "@reduxjs/toolkit";

import { baseApi } from "@/shared/api/base-api";
import { rootReducer } from "@/shared/store/root-reducer";

export const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }).concat(baseApi.middleware),
  devTools: import.meta.env.DEV,
});

export type AppStore = typeof store;
export type AppDispatch = AppStore["dispatch"];
