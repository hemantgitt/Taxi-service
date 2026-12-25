import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

/** The single RTK Query API. Features add endpoints with `api.injectEndpoints`. */
export const api = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({ baseUrl: "/api" }),
  endpoints: () => ({}),
});
