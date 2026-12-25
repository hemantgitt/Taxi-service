import { configureStore } from "@reduxjs/toolkit";

import { api } from "./api";
import { rideFlowReducer } from "./ride-flow";

/** A factory, not a singleton: server rendering must not share state between requests. */
export function makeStore() {
  return configureStore({
    reducer: {
      [api.reducerPath]: api.reducer,
      rideFlow: rideFlowReducer,
    },
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware().concat(api.middleware),
  });
}

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];
