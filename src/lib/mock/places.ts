import type { Place } from "@/types/ride";

function place(id: string, name: string, address: string, lng: number, lat: number): Place {
  return { id, name, address, location: [lng, lat] };
}

export const CURRENT_LOCATION = place("current", "Current location", "Dadar West, Mumbai", 72.8424, 19.0186);

export const PLACES: Place[] = [
  place("home", "Home", "Hiranandani Gardens, Powai", 72.9106, 19.1176),
  place("work", "Work", "Bandra Kurla Complex, Bandra East", 72.8686, 19.0674),
  place("gateway", "Gateway of India", "Apollo Bandar, Colaba", 72.8347, 18.922),
  place("csmt", "Chhatrapati Shivaji Terminus", "Fort, Mumbai", 72.8355, 18.9398),
  place("airport", "Mumbai Airport T2", "Sahar, Andheri East", 72.8745, 19.0974),
  place("marine", "Marine Drive", "Churchgate, Mumbai", 72.8231, 18.944),
  place("juhu", "Juhu Beach", "Juhu, Mumbai", 72.8265, 19.0988),
  place("phoenix", "Phoenix Palladium", "Lower Parel, Mumbai", 72.825, 18.9944),
  place("bandstand", "Bandstand Promenade", "Bandra West, Mumbai", 72.8194, 19.0453),
  place("siddhivinayak", "Siddhivinayak Temple", "Prabhadevi, Mumbai", 72.8305, 19.0169),
  place("sgnp", "Sanjay Gandhi National Park", "Borivali East, Mumbai", 72.8656, 19.2288),
  place("iitb", "IIT Bombay", "Powai, Mumbai", 72.9133, 19.1334),
];

const byId = (id: string) => PLACES.find((p) => p.id === id)!;

export const HOME_PLACE = byId("home");
export const WORK_PLACE = byId("work");
export const RECENT_PLACES = [byId("airport"), byId("phoenix")];
