export type LngLat = [lng: number, lat: number];

export type Place = {
  id: string;
  name: string;
  address: string;
  location: LngLat;
};

export type SavedPlaces = {
  home: Place | null;
  work: Place | null;
  recent: Place[];
};

export type RideTypeId = "bike" | "auto" | "cab";

export type RideOption = {
  id: RideTypeId;
  name: string;
  seats: number;
  etaMinutes: number;
  farePaise: number;
};

export type Driver = {
  name: string;
  photoUrl: string;
  rating: number;
  vehicle: string;
  plate: string;
  otp: string;
  etaMinutes: number;
  location: LngLat;
};
