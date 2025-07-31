import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { Birth } from "../types/api.types";

const baseQuery = fetchBaseQuery({
    baseUrl:
        import.meta.env.VITE_BASE_URL ||
        "https://api.wikimedia.org/feed/v1/wikipedia/",
});

export const api = createApi({
    reducerPath: "api",
    baseQuery: baseQuery,
    endpoints: (build) => ({
        fetchBirthsList: build.query<Birth[], { month: string; day: string }>({
            query: ({ month, day }) => ({
                url: `en/onthisday/births/${month}/${day}`,
                method: "GET",
            }),
            transformResponse: (response: { births: Birth[] }) => {
                return response.births.map((birth) => ({
                    text: birth.text,
                    year: birth.year,
                }));
            },
            transformErrorResponse: () => ([])
        }),
    }),
});

export const { useLazyFetchBirthsListQuery } = api;
