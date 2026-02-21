import { combineReducers } from "@reduxjs/toolkit";

import { authReducer } from "@/features/auth/model/auth-slice";
import { baseApi } from "@/shared/api/base-api";

export const rootReducer = combineReducers({
  auth: authReducer,
  [baseApi.reducerPath]: baseApi.reducer,
});

export type RootState = ReturnType<typeof rootReducer>;
