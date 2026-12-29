import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { API } from "../../app/api";
import { PAR_PAGE } from "./productsSlice";

export const productsApi = createApi({
  reducerPath: "productsApi",
  baseQuery: fetchBaseQuery({ baseUrl: API }),
  tagTypes: ["Products"],
  endpoints: (builder) => ({
    getProduits: builder.query({
      query: ({
        q = "",
        cat = "",
        prixMin = "",
        prixMax = "",
        noteMin = "",
        enStock = false,
        tri = "",
        page = 1,
      }) => {
        const params = new URLSearchParams({
          _page: String(page),
          _limit: String(PAR_PAGE),
        });
        if (q) params.set("q", q);
        if (cat) params.set("categoryId", cat);
        if (prixMin !== "" && Number(prixMin) > 0) {
          params.set("prix_gte", String(Math.round(Number(prixMin) * 100)));
        }
        if (prixMax !== "" && Number(prixMax) > 0) {
          params.set("prix_lte", String(Math.round(Number(prixMax) * 100)));
        }
        if (noteMin !== "" && Number(noteMin) > 0) {
          params.set("note_gte", String(noteMin));
        }
        if (enStock) params.set("stock_gte", "1");
        if (tri === "prix_asc") {
          params.set("_sort", "prix");
          params.set("_order", "asc");
        } else if (tri === "prix_desc") {
          params.set("_sort", "prix");
          params.set("_order", "desc");
        } else if (tri === "note_desc") {
          params.set("_sort", "note");
          params.set("_order", "desc");
        } else if (tri === "nouveautes") {
          params.set("_sort", "creeLe");
          params.set("_order", "desc");
        }
        return `/products?${params.toString()}`;
      },
      transformResponse: (items, meta) => ({
        items,
        total: Number(meta?.response?.headers.get("X-Total-Count") ?? items.length),
      }),
      providesTags: ["Products"],
    }),
  }),
});

export const { useGetProduitsQuery } = productsApi;
