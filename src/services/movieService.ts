import axios from "axios";
import type { Movie } from "../types/movie";

const token = import.meta.env.VITE_TMDB_TOKEN;

interface Response {
  results: Movie[];
  total_pages: number;
}

export const fetchMovies = async (
  query: string | number,
  page: number | string,
): Promise<Response | undefined> => {
  try {
    const response = await axios.get<Response>(
      `https://api.themoviedb.org/3/search/movie`,
      {
        params: {
          query,
          page,
        },
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );

    return response.data;
  } catch (error) {
    console.log(error);
  }
};
