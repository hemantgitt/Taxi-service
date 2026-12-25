import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

import { CURRENT_LOCATION } from "@/lib/mock/places";
import type { Driver, Place, RideTypeId } from "@/types/ride";

export type RideStep = "home" | "choose" | "searching" | "onTrip";
export type SearchField = "pickup" | "dropoff";

type RideFlowState = {
  step: RideStep;
  /** Destination search is the expanded state of the home step. */
  searchOpen: boolean;
  activeField: SearchField;
  pickup: Place | null;
  dropoff: Place | null;
  rideType: RideTypeId;
  driver: Driver | null;
};

const initialState: RideFlowState = {
  step: "home",
  searchOpen: false,
  activeField: "dropoff",
  pickup: CURRENT_LOCATION,
  dropoff: null,
  rideType: "auto",
  driver: null,
};

const rideFlow = createSlice({
  name: "rideFlow",
  initialState,
  reducers: {
    searchOpened(state) {
      state.searchOpen = true;
      state.activeField = "dropoff";
    },
    searchClosed: () => initialState,
    fieldFocused(state, action: PayloadAction<SearchField>) {
      state.activeField = action.payload;
    },
    placeSelected(state, action: PayloadAction<Place>) {
      state[state.activeField] = action.payload;
      if (state.pickup && state.dropoff) {
        state.step = "choose";
        state.searchOpen = false;
      } else {
        state.activeField = state.pickup ? "dropoff" : "pickup";
      }
    },
    destinationPicked(state, action: PayloadAction<Place>) {
      state.dropoff = action.payload;
      state.step = "choose";
      state.searchOpen = false;
    },
    routeEdited(state) {
      state.step = "home";
      state.searchOpen = true;
      state.activeField = "dropoff";
    },
    rideTypeSelected(state, action: PayloadAction<RideTypeId>) {
      state.rideType = action.payload;
    },
    rideRequested(state) {
      if (state.step === "choose") state.step = "searching";
    },
    driverFound(state, action: PayloadAction<Driver>) {
      if (state.step !== "searching") return;
      state.driver = action.payload;
      state.step = "onTrip";
    },
    rideCancelled: () => initialState,
  },
});

export const {
  searchOpened,
  searchClosed,
  fieldFocused,
  placeSelected,
  destinationPicked,
  routeEdited,
  rideTypeSelected,
  rideRequested,
  driverFound,
  rideCancelled,
} = rideFlow.actions;

export const rideFlowReducer = rideFlow.reducer;
