import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import apiConfig from '../../api/apiConfig';

export const tmdbApi = createApi({
  reducerPath: 'tmdbApi',
  baseQuery: fetchBaseQuery({
    baseUrl: apiConfig.baseUrl,
  }),
  endpoints: (builder) => ({
    getTrendingMovies: builder.query({
      query: (timeWindow = 'day') =>
        `/trending/movie/${timeWindow}?api_key=${apiConfig.apiKey}&language=az-AZ`,
    }),
    getTrendingTv: builder.query({
      query: (timeWindow = 'day') =>
        `/trending/tv/${timeWindow}?api_key=${apiConfig.apiKey}&language=az-AZ`,
    }),
    getPopularMovies: builder.query({
      query: (page = 1) =>
        `/movie/popular?api_key=${apiConfig.apiKey}&language=az-AZ&page=${page}`,
    }),
    getPopularTv: builder.query({
      query: (page = 1) =>
        `/tv/popular?api_key=${apiConfig.apiKey}&language=az-AZ&page=${page}`,
    }),
    getMovieDetails: builder.query({
      query: (id) =>
        `/movie/${id}?api_key=${apiConfig.apiKey}&language=az-AZ&append_to_response=credits`,
    }),
    getTvDetails: builder.query({
      query: (id) =>
        `/tv/${id}?api_key=${apiConfig.apiKey}&language=az-AZ&append_to_response=credits`,
    }),
    searchMulti: builder.query({
      query: ({ query, page = 1 }) =>
        `/search/multi?api_key=${apiConfig.apiKey}&language=az-AZ&query=${encodeURIComponent(query)}&page=${page}&include_adult=false`,
    }),
  }),
});

export const {
  useGetTrendingMoviesQuery,
  useGetTrendingTvQuery,
  useGetPopularMoviesQuery,
  useGetPopularTvQuery,
  useGetMovieDetailsQuery,
  useGetTvDetailsQuery,
  useLazySearchMultiQuery,
  useSearchMultiQuery,
} = tmdbApi;
