import { useEffect, useState } from "react";
import MovieGrid from "../MovieGrid/MovieGrid";
import SearchBar from "../SearchBar/SearchBar";
import s from "./App.module.css";
import { fetchMovies } from "../../services/movieService";
import type { Movie } from "../../types/movie";
import Loader from "../Loader/Loader";
import ErrorMessage from "../ErrorMessage/ErrorMessage";
import MovieModal from "../MovieModal/MovieModal";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import Pagination from "../ReactPaginate/Pagination";
import toast from "react-hot-toast";

function App(): React.ReactElement {
  const [currentMovie, setCurrentMovie] = useState<Movie | null>(null);
  const [page, setPage] = useState<number>(1);
  const [query, setQuery] = useState<string>("");

  const { data, isLoading, isError, isSuccess } = useQuery({
    queryKey: ["movies", query, page],
    queryFn: () => fetchMovies(query, page),
    enabled: query !== "",
    placeholderData: keepPreviousData,
  });

  console.log("data : ", data);
  console.log("isSuccess : ", isSuccess);

  useEffect(() => {
    if (isSuccess && data?.results.length === 0) {
      toast("No movies found for your request.");
    }
  }, [isSuccess, data]);

  const onClose = (): void => {
    setCurrentMovie(null);
  };

  const handleSubmit = (query: string): void => {
    setQuery(query);
    setPage(1);
  };

  const setNextPage = (nextPage: number) => {
    setPage(nextPage);
  };

  const handleImageClick = (movie: Movie): void => {
    setCurrentMovie(movie);
  };

  const movies = data && data?.results.length > 1 ? data.results : [];
  const totalPages = data?.total_pages ?? 0;

  return (
    <div className={s.app}>
      {isLoading ? (
        <Loader />
      ) : !isError ? (
        <SearchBar onSubmit={handleSubmit} />
      ) : (
        <ErrorMessage />
      )}
      {movies.length > 0 && (
        <Pagination
          forcePage={page}
          pageCount={totalPages}
          onPageChange={setNextPage}
        />
      )}
      {movies.length > 0 && (
        <MovieGrid onSelect={handleImageClick} movies={movies} />
      )}
      {currentMovie !== null && (
        <MovieModal onClose={onClose} movie={currentMovie} />
      )}
    </div>
  );
}

export default App;
